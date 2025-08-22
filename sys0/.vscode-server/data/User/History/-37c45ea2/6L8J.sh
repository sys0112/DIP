#!/bin/sh

cities="goesan danyang boeun yeongdong okcheon eumseong jecheon jeungpyeong jincheon cheongju chungju"  # 배열 대신 공백으로 구분된 문자열

output_dir="./rain_data"

# rain_data 디렉토리가 없으면 생성
[ ! -d "$output_dir" ] && mkdir "$output_dir"

cd "$output_dir" || exit 1  # rain_data 디렉토리로 이동 실패 시 종료

while true; do
    for city in $cities; do  # 배열 대신 공백으로 구분된 문자열을 순회
        response=$(curl -s "http://182.213.27.103:50017/rain?cityinfo=$city")
        echo "$response" > "${city}.json"
        echo "Updated: ${city}.json"
    done
    sleep 600
done
