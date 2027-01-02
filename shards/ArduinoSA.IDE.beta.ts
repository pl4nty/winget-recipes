import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ArduinoSA.IDE.beta', (version) => [
	`https://downloads.arduino.cc/arduino-ide/arduino-ide_${version.replace(/\.0$/, '')}-beta.12_Windows_64bit.msi`,
	`https://downloads.arduino.cc/arduino-ide/arduino-ide_${version.replace(/\.0$/, '')}-beta.12_Windows_64bit.exe`,
]);
