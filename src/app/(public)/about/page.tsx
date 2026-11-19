import { Container, Stack, Typography } from '@mui/material';

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h1" gutterBottom color="text.primary">
        عن يَنبوع
      </Typography>
      <Stack spacing={2}>
        <Typography variant="body1">
          يَنبوع منصة تجمع الأسر في الخليج بمعلمين ومختصين موثّقين لأطفالهم: تأسيس في القراءة والكتابة
          والحساب، وتخاطب ونطق، وصعوبات تعلّم، وتعديل سلوك، وغيرها.
        </Typography>
        <Typography variant="body1">
          الاسم من الينبوع، أول مصدر للماء الصافي. وهذا اللي نبيه لكل طفل: بداية صحيحة مع التعلّم، مع شخص
          يعرف كيف يوصل له.
        </Typography>
        <Typography variant="body1">
          تكتب وش يحتاج طفلك، ويوصلك عروض من المختصين المناسبين، وتختار اللي يناسبكم. وفريق يَنبوع يراجع بيانات
          كل مختص قبل ما يظهر في الدليل.
        </Typography>
      </Stack>
    </Container>
  );
}
