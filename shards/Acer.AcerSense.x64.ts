import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Acer.AcerSense.x64', (version) => [
	`https://global-download.acer.com/GDFiles/Application/AcerSense/AcerSense_Acer_${version}_W11x64_A.zip?acerid=639167638961325272`,
]);
