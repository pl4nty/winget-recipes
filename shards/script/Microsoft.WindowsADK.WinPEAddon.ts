import { defineShard } from 'anthelion';
import { compareVersions } from 'anthelion/helpers';

// The ADK page links each Windows PE add-on build through go.microsoft.com, so the installer URL is the redirect's destination.
export default defineShard(async () => {
	const page = await fetch('https://learn.microsoft.com/en-us/windows-hardware/get-started/adk-install').then((response) => response.text());
	const [latest] = [
		...page.matchAll(/linkid=(\d+)"[^>]*>Download the Windows PE add-on for the (?:Windows )?ADK (10\.1\.\d+\.\d+)/gi),
	]
		.map(([, link, version]) => ({ link: link!, version: version! }))
		.sort((a, b) => compareVersions(b.version, a.version));
	if (!latest) throw new Error('No Windows PE add-on build found');
	const response = await fetch(`https://go.microsoft.com/fwlink/?linkid=${latest.link}`, { method: 'HEAD', redirect: 'manual' });
	const url = response.headers.get('location');
	if (!url) throw new Error(`No installer redirect for Windows PE add-on ${latest.version}`);

	return {
		version: latest.version,
		urls: () => [{ url, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: 'https://learn.microsoft.com/en-us/windows-hardware/get-started/what-s-new-in-kits-and-tools' },
	};
});
