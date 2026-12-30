import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Microchip.MPLABXC8CCompiler', (version) => [
	`https://ww1.microchip.com/downloads/aemDocuments/documents/DEV/ProductDocuments/SoftwareTools/xc8-${version}-full-install-windows-x64-installer.exe`,
]);
