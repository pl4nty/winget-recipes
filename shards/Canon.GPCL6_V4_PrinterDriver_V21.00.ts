import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Canon.GPCL6_V4_PrinterDriver_V21.00', (version) => [
	`https://gdlp01.c-wss.com/gds/0/0100011580/03/GPlus_PCL6_Driver_V${version.replaceAll('.', '')}_32_64_00.exe`,
]);
