
function processWeatherData(dataList) {
    console.log("---bat dau xu ly du lieu");
    /////
    dataList.forEach((sensor) => {
            ///
            const sensorId = (typeof sensor === 'object' && sensor !== null) ? sensor.id : "unknown";
            try {
                ///1
                if (typeof sensor !== 'object' || sensor === null) {
                    throw new Error("du lieu khong hop le(khong phai opject");
                }
                ///2
                if (typeof sensor.temp !== 'number') {
                    throw new Error(`kieu du lieu sai: ${typeof sensor.temp}. mong doi:number`);
                }
                ////3
                if (sensor.temp > 100 || sensor.temp < -50) {
                    throw new Error(`du lieu bat thuong: ${sensor.temp}°C vuot nguong cho phep`);
                }
                console.log(`cam bien ${sensorId}: nhiet do la ${sensor.temp.toFixed(1)}°C`);
            } catch (error) {
                console.error(`[canh bao] cam bien ${sensorId} gap loi ${error.message}`);
            } finally {
                console.log(`[LOG] da quyet xong cam bien ${sensorId}`);
            }
        });

    console.log("---hoan thanh du lieu")

}


processWeatherData(sensorData)