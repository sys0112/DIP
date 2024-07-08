npm install --ignore-scripts
npm run ng -- build --prod
docker stop coronaClient
docker rm coronaClient
docker rmi corona-city-client
docker build -t corona-city-client .
docker run --name coronaClient -d -p 9999:80 corona-city-client
