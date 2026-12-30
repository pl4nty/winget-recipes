import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SerialTool.SerialTool', (version) => [
	`https://www.serialtool.com/dist/SerialTool_${version}_Windows_Setup.zip`,
]);
