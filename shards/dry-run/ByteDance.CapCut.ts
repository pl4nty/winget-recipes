import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('ByteDance.CapCut', (version) => [
	`https://sf16-web-tos-buz.capcutstatic.com/obj/capcut-web-buz-sg/packages/CapCut_${version.replaceAll('.', '_')}_capcutpc_0_creatortool.exe`,
]);
