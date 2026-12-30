import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Xiaomi.MiAssistant', (version) => [
	`https://miuirom.xiaomi.com/rom/u1106245679/${version}/MiAssistant-${version}.zip`,
]);
