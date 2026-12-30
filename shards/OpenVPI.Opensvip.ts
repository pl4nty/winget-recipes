import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('OpenVPI.Opensvip', (version) => [
	`https://openvpi-1307911855.cos.ap-beijing.myqcloud.com/converter/opensvip_converter_${version}.zip`,
]);
