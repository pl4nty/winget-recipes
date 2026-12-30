import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Acer.AcerSense.ARM64', (version) => [
	`https://global-download.acer.com/GDFiles/Application/AcerSense/AcerSense_Acer_${version}_20260327_W11ARM64_A.zip?acerid=639186451301703638`,
]);
