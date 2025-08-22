export const environment = {
  server :  'http://203.245.2.252',
  vworldAPIKey: 'B02C4260-6747-3DFF-BC31-39F203092038',
  geoserver : 'http://localhost:50012/geoserver',
  apiserver : 'http://203.245.2.252/api',
  cctvAPIKey : 'a1b4f4e498ca4b92befa27e4e79302eb',
  basePath: 'http://localhost:4200',
  SECURITY_MODULE_URL: 'http://${DHUB_SECURITY_MODULE_IP}:30000',
  CLIENT_ID: '${YOUR_CLIENT_ID}',
  CLIENT_SECRET: '${YOUR_CLIENT_SECRET}',
  REDIRECT_URI: 'http://${YOUR_APP_URL}/auth-callback',
  rainfallAPI : 'http://localhost:50014',
  //rainfallAPI : 'http://210.104.148.150',
  // rainfallAPI : 'http://182.213.27.103:50017',
  // 충북 주무관 정보
  emergencyContacts : {
    region: '충청북도 수자원 관리과',
    email: 'chungbukcb@gmail.com',
    mainContact: {
      role: '주무관',
      name: '윤종진',
      department: '하수도팀',
      phone: '043-220-4095'
    },
    subContacts: [
      {
        role: '주무관',
        name: '윤종진',
        department: '하수도팀',
        phone: '043-220-4095'
      }
    ]
  }
};
