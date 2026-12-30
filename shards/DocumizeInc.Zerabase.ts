import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('DocumizeInc.Zerabase', (version) => [
	`https://zerabase-downloads.s3.us-east-2.amazonaws.com/win/Zerabase-${version}-x64-Setup.exe`,
	`https://zerabase-downloads.s3.us-east-2.amazonaws.com/win/Zerabase-${version}-arm64-Setup.exe`,
]);
