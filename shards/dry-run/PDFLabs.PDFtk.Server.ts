import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('PDFLabs.PDFtk.Server', (version) => [
	`https://www.pdflabs.com/tools/pdftk-the-pdf-toolkit/pdftk_server-${version}-win-setup.exe`,
]);
