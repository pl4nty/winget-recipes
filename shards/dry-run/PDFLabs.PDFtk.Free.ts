import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('PDFLabs.PDFtk.Free', (version) => [
	`https://www.pdflabs.com/tools/pdftk-the-pdf-toolkit/pdftk_free-${version}-win-setup.exe`,
]);
