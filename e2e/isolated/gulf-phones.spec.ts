import { test, expect, type Browser, type Page } from '@playwright/test';
import { account, authFile, type Role } from '../support/accounts';
import { clientAs, createE2eRequest, deleteE2eRequests, e2eText } from '../support/data';
import type { Tables } from '../../src/types/database';

// NAB-151: Gulf mobiles save on both profile forms (stored as E.164), and an accepted offer's WhatsApp
// link points at the Gulf number. Saving a profile overwrites the shared e2e parent's and educator's
// phones (offers.spec and the other isolated specs expect 01000000001 / 01000000002), so this lives in
// the "isolated" project and puts every changed field back in afterAll, failing loudly if it can't.
const PARENT_PHONE = '01000000001';
const EDUCATOR_PHONE = '01000000002';

// Test numbers no real user should hold.
const PARENT_SA = '+966 50 000 0901';
const PARENT_SA_STORED = '+966500000901';
const PARENT_SA_ARABIC_DIGITS = '+٩٦٦ ٥٥ ٠٠٠ ٠٩٠٢';
const PARENT_SA_ARABIC_STORED = '+966550000902';
const EDUCATOR_UAE_WHATSAPP = '+971 50 000 0903';
const EDUCATOR_UAE_WHATSAPP_STORED = '+971500000903';
const PHONE_ERROR = /رقم الجوال غير صحيح/;

async function pageAs(browser: Browser, role: Role): Promise<Page> {
  const context = await browser.newContext({ storageState: authFile(role) });
  return context.newPage();
}

/** Picks the first option of an MUI select; multi-selects stay open, so Escape closes them. */
async function pickFirst(page: Page, label: RegExp) {
  await page.getByRole('combobox', { name: label }).click();
  const listbox = page.getByRole('listbox');
  await listbox.getByRole('option').filter({ hasNotText: /^بدون تحديد$/ }).first().click();
  if (await listbox.isVisible()) await page.keyboard.press('Escape');
  await expect(listbox).toBeHidden();
}

test.describe('Gulf phone numbers (NAB-151)', () => {

  test.describe('parent profile', () => {
    test.skip(!account('parent'), 'needs the e2e parent account');

    type ParentSnapshot = Pick<Tables<'profiles'>, 'phone' | 'governorate_id' | 'city' | 'onboarding_completed'>;
    let original: ParentSnapshot | null = null;

    test.beforeAll(async () => {
      const { supabase, userId } = await clientAs('parent');
      try {
        const { data, error } = await supabase
          .from('profiles').select('phone, governorate_id, city, onboarding_completed').eq('id', userId).single();
        if (error || !data) throw new Error(`could not read the e2e parent: ${error?.message ?? 'no row'}`);
        // A different phone means an earlier run didn't restore it: don't take that as the original.
        if (data.phone !== PARENT_PHONE) throw new Error(`e2e parent phone is ${data.phone}, expected ${PARENT_PHONE}; restore it first`);
        original = data;
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }
    });

    test.afterAll(async () => {
      if (!original) return;
      const { supabase, userId } = await clientAs('parent');
      try {
        const { error } = await supabase.from('profiles').update(original).eq('id', userId);
        if (error) throw new Error(`could not restore the e2e parent profile: ${error.message}`);
        const { data } = await supabase.from('profiles').select('phone').eq('id', userId).single();
        if (data?.phone !== PARENT_PHONE) throw new Error(`e2e parent phone is still ${data?.phone} after restore`);
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }
    });

    async function storedPhone(): Promise<string | null> {
      const { supabase, userId } = await clientAs('parent');
      try {
        const { data } = await supabase.from('profiles').select('phone').eq('id', userId).single();
        return data?.phone ?? null;
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }
    }

    async function fillAndSave(page: Page, phone: string) {
      await page.goto('/parent/profile');
      await page.getByLabel(/^رقم الهاتف/).fill(phone);
      await pickFirst(page, /^المحافظة/);
      await page.getByLabel(/^المنطقة \/ الحي/).fill('حي الاختبار');
      await page.getByRole('button', { name: 'حفظ وإكمال البيانات' }).click();
    }

    test('saves +966 (Latin and Arabic-Indic digits) and rejects a local 05x number', async ({ browser }) => {
      test.slow();
      const page = await pageAs(browser, 'parent');

      await fillAndSave(page, PARENT_SA);
      await expect(page).toHaveURL(/\/parent$/);
      await expect.poll(storedPhone).toBe(PARENT_SA_STORED);

      await fillAndSave(page, PARENT_SA_ARABIC_DIGITS);
      await expect(page).toHaveURL(/\/parent$/);
      await expect.poll(storedPhone).toBe(PARENT_SA_ARABIC_STORED);

      // Without the country code a 05x number could be Saudi or Emirati: rejected with the Arabic error.
      await fillAndSave(page, '0501234567');
      await expect(page.getByRole('alert').filter({ hasText: PHONE_ERROR })).toBeVisible();
      await expect(page).toHaveURL(/\/parent\/profile$/);
      expect(await storedPhone()).toBe(PARENT_SA_ARABIC_STORED);

      await page.context().close();
    });
  });

  test.describe('educator profile and the WhatsApp link', () => {
    test.skip(!account('educator') || !account('parent'), 'needs the e2e educator and parent accounts');

    type EducatorRow = Pick<Tables<'educators'>, 'id' | 'full_name' | 'phone' | 'whatsapp_number' | 'governorate_id' | 'city_id'
      | 'bio' | 'experience_years' | 'gender' | 'profile_image' | 'verification_status'>;
    type ProfileRow = Pick<Tables<'profiles'>, 'full_name' | 'phone' | 'governorate_id' | 'avatar_url' | 'onboarding_completed'>;
    let original: { educator: EducatorRow; profile: ProfileRow; subjects: number[]; levels: number[]; locations: number[] } | null = null;
    let marker = '';

    test.beforeAll(async () => {
      const { supabase, userId } = await clientAs('educator');
      try {
        const { data: educator, error } = await supabase
          .from('educators')
          .select('id, full_name, phone, whatsapp_number, governorate_id, city_id, bio, experience_years, gender, profile_image, verification_status')
          .eq('user_id', userId).single();
        if (error || !educator) throw new Error(`could not read the e2e educator: ${error?.message ?? 'no row'}`);
        if (educator.phone !== EDUCATOR_PHONE) throw new Error(`e2e educator phone is ${educator.phone}, expected ${EDUCATOR_PHONE}; restore it first`);
        // Editing a rejected educator's profile sends it back to review and notifies every admin.
        if (educator.verification_status !== 'verified') throw new Error(`e2e educator is ${educator.verification_status}, expected verified`);
        const { data: profile, error: profileError } = await supabase
          .from('profiles').select('full_name, phone, governorate_id, avatar_url, onboarding_completed').eq('id', userId).single();
        if (profileError || !profile) throw new Error(`could not read the e2e educator profile: ${profileError?.message}`);
        const ids = async (table: 'educator_subjects' | 'educator_levels' | 'educator_locations', column: string) => {
          const { data, error: listError } = await supabase.from(table).select(column).eq('educator_id', educator.id);
          if (listError) throw new Error(`could not read ${table}: ${listError.message}`);
          return ((data ?? []) as unknown as Record<string, number>[]).map((row) => row[column]);
        };
        original = {
          educator,
          profile,
          subjects: await ids('educator_subjects', 'subject_id'),
          levels: await ids('educator_levels', 'level_id'),
          locations: await ids('educator_locations', 'governorate_id'),
        };
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }
    });

    test.afterAll(async () => {
      if (marker) await deleteE2eRequests({ prefix: marker });
      if (!original) return;
      const { educator, profile, subjects, levels, locations } = original;
      const { supabase, userId } = await clientAs('educator');
      try {
        const { id, verification_status: _status, ...fields } = educator;
        const { error } = await supabase.from('educators').update(fields as never).eq('id', id);
        if (error) throw new Error(`could not restore the e2e educator: ${error.message}`);
        const replace = async (table: 'educator_subjects' | 'educator_levels' | 'educator_locations', column: string, values: number[]) => {
          const { error: deleteError } = await supabase.from(table).delete().eq('educator_id', id);
          if (deleteError) throw new Error(`could not restore ${table}: ${deleteError.message}`);
          if (!values.length) return;
          const { error: insertError } = await supabase.from(table).insert(values.map((v) => ({ educator_id: id, [column]: v })) as never);
          if (insertError) throw new Error(`could not restore ${table}: ${insertError.message}`);
        };
        await replace('educator_subjects', 'subject_id', subjects);
        await replace('educator_levels', 'level_id', levels);
        await replace('educator_locations', 'governorate_id', locations);
        const { error: profileError } = await supabase.from('profiles').update(profile).eq('id', userId);
        if (profileError) throw new Error(`could not restore the e2e educator profile: ${profileError.message}`);

        const { data } = await supabase.from('educators').select('phone, whatsapp_number, verification_status').eq('id', id).single();
        if (data?.phone !== EDUCATOR_PHONE || data.whatsapp_number !== educator.whatsapp_number || data.verification_status !== 'verified') {
          throw new Error(`e2e educator not restored: ${JSON.stringify(data)}`);
        }
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }
    });

    test('educator saves a UAE WhatsApp number; the accepted offer links to it', async ({ browser }) => {
      test.slow();
      const educator = await pageAs(browser, 'educator');

      // Save the profile: the Egyptian phone stays valid (stored as +20…), WhatsApp is Emirati
      await educator.goto('/teacher/profile');
      await educator.getByLabel(/^رقم الهاتف/).fill(EDUCATOR_PHONE);
      await educator.getByLabel(/^رقم الواتساب/).fill(EDUCATOR_UAE_WHATSAPP);
      await pickFirst(educator, /^محافظة الإقامة/);
      await pickFirst(educator, /^الخدمات التي تقدمها/);
      await pickFirst(educator, /^المراحل التعليمية/);
      await educator.getByLabel(/^سنوات الخبرة/).fill(String(original!.educator.experience_years ?? 3));
      await educator.getByLabel(/^نبذة عنك/).fill(original!.educator.bio ?? 'حساب اختبار آلي.');
      await educator.getByRole('button', { name: 'حفظ الملف الشخصي' }).click();
      await expect(educator).toHaveURL(/\/teacher$/);

      const { supabase, userId } = await clientAs('educator');
      try {
        const { data } = await supabase.from('educators').select('phone, whatsapp_number, verification_status').eq('user_id', userId).single();
        expect(data).toEqual({ phone: '+201000000002', whatsapp_number: EDUCATOR_UAE_WHATSAPP_STORED, verification_status: 'verified' });
      } finally {
        await supabase.auth.signOut({ scope: 'local' });
      }

      // An offer on an e2e request, accepted by the parent: the contact card's WhatsApp link is Emirati
      marker = e2eText('طلب واتساب خليجي');
      const requestId = await createE2eRequest(`${marker} — طلب لتجربة رابط واتساب لرقم خليجي في اختبار آلي.`);
      await educator.goto('/requests');
      // Open the card's link directly: a client-side click can outlast the timeout while the dev server
      // compiles the offer page for the first time.
      const offerHref = await educator.locator('.MuiCard-root', { hasText: marker }).getByRole('link', { name: 'قدّم عرضك' }).getAttribute('href');
      expect(offerHref).toMatch(/^\/teacher\/requests\/[0-9a-f-]+\/offer$/);
      await educator.goto(offerHref!);
      await educator.getByLabel(/^السعر/).fill('250');
      await educator.getByRole('combobox', { name: /^لكل/ }).click();
      await educator.getByRole('listbox').getByRole('option').first().click();
      await educator.getByLabel(/^المواعيد المتاحة لك/).fill('السبت من 5 إلى 7 مساءً');
      const tomorrow = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date(Date.now() + 86_400_000));
      await educator.getByLabel(/^تاريخ البدء المتوقع/).fill(tomorrow);
      await educator.getByRole('button', { name: 'إرسال العرض' }).click();
      await expect(educator).toHaveURL(/\/teacher\/offers$/);

      const parent = await pageAs(browser, 'parent');
      await parent.goto(`/parent/requests/${requestId}`);
      const offer = parent.locator('.MuiPaper-outlined', { hasText: 'السبت من 5' });
      await offer.getByRole('button', { name: 'قبول العرض' }).click();
      const dialog = parent.getByRole('dialog');
      await dialog.getByRole('button', { name: 'قبول العرض' }).click();
      await expect(dialog).toBeHidden();
      await expect(offer.getByText('العرض المقبول')).toBeVisible();
      await expect(parent.getByRole('link', { name: 'واتساب' })).toHaveAttribute('href', /^https:\/\/wa\.me\/971500000903(\?|$)/);

      await Promise.all([educator.context().close(), parent.context().close()]);
    });
  });
});
