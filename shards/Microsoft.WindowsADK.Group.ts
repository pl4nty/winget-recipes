// The install page lists several current ADK lines (e.g. 10.1.26100.x and 10.1.28000.x); take the highest.
const latestBuild = async (product: string) => {
	const page = await fetch(
		'https://learn.microsoft.com/en-us/windows-hardware/get-started/adk-install',
	).then((response) => response.text());
	const regex = new RegExp(
		String.raw`href="(https://go\.microsoft\.com/fwlink/\?linkid=\d+)"[^>]*>Download the ${product}(?:Windows )?ADK (\d+(?:\.\d+)+)`,
		'gi',
	);
	const latest = [...page.matchAll(regex)]
		.map(([, url, version]) => ({ url: url!, version: version! }))
		.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
		.at(-1);
	if (!latest) throw new Error(`No download link for the ${product}ADK found`);
	return latest;
};

const releaseNotes = {
	releaseNotesUrl:
		'https://learn.microsoft.com/en-us/windows-hardware/get-started/what-s-new-in-kits-and-tools',
};

export default {
	'Microsoft.WindowsADK': defineShard({
		strategy: async () => {
			const { url, version } = await latestBuild('');
			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
		releaseNotes,
	}),
	// The installer URL is the destination of the page's go.microsoft.com link.
	'Microsoft.WindowsADK.WinPEAddon': defineShard({
		strategy: async () => {
			const { url: link, version } = await latestBuild('Windows PE add-on for the ');
			const response = await fetch(link, { method: 'HEAD', redirect: 'manual' });
			const url = response.headers.get('location');
			if (!url) throw new Error(`No installer redirect for Windows PE add-on ${version}`);
			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
		releaseNotes,
	}),
};
