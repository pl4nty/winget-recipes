import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Qingfeng.HeyboxChat', (version) => [
	`https://macc.max-c.com/chat/pc/chat_installer_new_${version}.1635.exe`,
	`https://macc.max-c.com/chat/pc/chat_installer_x64_new_${version}.1634.exe`,
]);
