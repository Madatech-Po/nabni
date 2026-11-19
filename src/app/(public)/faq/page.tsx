import { Container, Stack, Typography } from '@mui/material';

// Answers only what the product does today.
const FAQ = [
  {
    q: 'كيف أبدأ كولي أمر؟',
    a: 'أنشئ حسابك، واكتب طلبًا يوضّح وش يحتاج طفلك: الخدمة، وعمره، ومكان الدروس. المختصون المناسبون يرسلون لك عروضهم.',
  },
  {
    q: 'كيف أختار المختص المناسب؟',
    a: 'كل عرض فيه نبذة عن المختص وخبرته وسعره. قارن بينها واقبل العرض اللي يناسبكم، وبعدها تظهر لكم بيانات التواصل.',
  },
  {
    q: 'هل المختصون موثّقون؟',
    a: 'نعم. فريق يَنبوع يراجع بيانات كل معلم ومختص قبل ما يظهر في الدليل أو يقدّم عروض.',
  },
  {
    q: 'أنا معلم أو مختص، كيف أنضم؟',
    a: 'سجّل كمختص وأكمل ملفك. بعد ما يوثّقه الفريق تقدر تتصفح طلبات الأسر وترسل عروضك. التسجيل مجاني.',
  },
  {
    q: 'ما لقيت جواب سؤالي؟',
    a: 'اكتب لنا من صفحة "تواصل معنا"، وفريق يَنبوع يرد عليك.',
  },
] as const;

export default function FaqPage() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h1" gutterBottom color="text.primary">
        الأسئلة الشائعة
      </Typography>
      <Stack component="dl" spacing={3} sx={{ m: 0 }}>
        {FAQ.map(({ q, a }) => (
          <div key={q}>
            <Typography component="dt" variant="h4" gutterBottom>
              {q}
            </Typography>
            <Typography component="dd" variant="body1" color="text.secondary" sx={{ m: 0 }}>
              {a}
            </Typography>
          </div>
        ))}
      </Stack>
    </Container>
  );
}
