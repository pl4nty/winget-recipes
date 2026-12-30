import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('ByteDance.JianyingPro', (version) => [
	`https://lf3-package.vlabstatic.com/obj/faceu-packages/Jianying_${version.replaceAll('.', '_')}_jianyingpro_0_creatortool.exe`,
]);
