import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Balsamiq.Wireframes', (version) => [
	`https://s3.amazonaws.com/build_archives/Wireframes-Windows/Balsamiq_Wireframes_${version}_x86_Setup.exe`,
	`https://s3.amazonaws.com/build_archives/Wireframes-Windows/Balsamiq_Wireframes_${version}_x64_Setup.exe`,
]);
