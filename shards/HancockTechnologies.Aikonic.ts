import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('HancockTechnologies.Aikonic', (version) => [
		`https://aikonic.app/download/Aikonic_${version}_x64_en-US.msi?from=winget`,
	]),
	releaseNotes: { releaseNotesUrl: 'https://aikonic.app/roadmap/' },
};
