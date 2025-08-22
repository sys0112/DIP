const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Gmail 설정
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'vmfl1306@gmail.com',
    pass: 'qsmx xevx wxkc wwwi', // 앱 비밀번호
  },
});

// 메일 발송 API
app.post('/send-emails', (req, res) => {
  const { emails, subject, text } = req.body;

  const sendEmails = emails.map((email) => {
    const mailOptions = {
      from: 'vmfl1306@gmail.com',
      to: email,
      subject: subject,
      text: text,
    };
    return transporter.sendMail(mailOptions);
  });

  Promise.all(sendEmails)
    .then(() => {
      res.status(200).json({ message: '이메일 발송 성공' });
    })
    .catch((err) => {
      console.error('메일 발송 실패:', err);
      res.status(500).json({ message: '이메일 발송 실패', error: err.message });
    });
});

// HTTP 서버 실행 (포트 50013)
app.listen(50013, () => {
  console.log('Server running on http://localhost:50013');
});
