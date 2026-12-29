const notes = 'https://onlinehelp.colorlogic.de/en/whats-new-in-copra/';
const url = (version: string) =>
	`https://www.colorlogic.de/seiten/download/CoPrA-${version}-win-x64.zip`;

// The release notes can list a version (12.0.1) that has no public download, so take the newest one that does.
export default defineShard({
	strategy: async () => {
		const page = await fetch(notes).then((response) => response.text());
		const versions = [
			...new Set([...page.matchAll(/What&#8217;s new (\d+\.\d+\.\d+)/g)].map((m) => m[1]!)),
		];
		for (const version of versions.sort((a, b) => Anthelion.compareVersions(b, a))) {
			const { ok, status } = await fetch(url(version), { method: 'HEAD' });
			if (ok) return { version };
			if (status !== 404) throw new Error(`${url(version)} answers ${status}`);
		}
		throw new Error('No CoPrA download found');
	},
	urls: ({ version }) => [url(version)],
	releaseNotes: ({ version }) => ({ releaseNotesUrl: `${notes}#${version.replaceAll('.', '')}` }),
});
