const fs = require('fs');
const https = require('https');
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// SSL 인증서 로드
const options = {
  key: fs.readFileSync('/etc/ssl/dosiwanc_shop__rsa.key'),
  cert: fs.readFileSync('/etc/ssl/dosiwanc_shop__bundle.pem'),
};

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'vmfl1306@gmail.com', // 발신자 이메일
    pass: 'qsmz xevx wxkc wwwi', // 앱 비밀번호
  },
});

app.post('/send-emails', (req, res) => {
  const { emails, subject, text } = req.body;

  // 이메일 발송을 위한 mailOptions 설정
  const sendEmails = emails.map((email) => {
    const mailOptions = {
      from: 'vmfl1306@gmail.com',
      to: email, // 각각의 이메일 주소로 전송
      subject: subject,
      text: text,
    };

    return transporter.sendMail(mailOptions);
  });

  // 이메일 보내기
  Promise.all(sendEmails)
    .then(() => {
      res.status(200).json({ message: '이메일 발송 성공' });
    })
    .catch((err) => {
                                                           
          res.status(500).send('이메일 발송 실패');
    });
});


// HTTPS 서버 실행
https.createServer(options, app).listen(51017, () => {
  console.log('Server running on https://localhost:51017');
});


