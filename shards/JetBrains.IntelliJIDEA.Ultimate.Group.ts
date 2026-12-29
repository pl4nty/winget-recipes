type Release = {
	build: string;
	notesLink?: string;
	downloads: Record<string, { link: string }>;
};

export default {
	'JetBrains.IntelliJIDEA.Ultimate': defineShard({
		strategy: 'json',
		json: {
			url: 'https://data.services.jetbrains.com/products/releases?code=IIU&latest=true&type=release',
			path: 'IIU.0.version',
		},
		urls: [
			'https://download.jetbrains.com/idea/idea-{version}.exe',
			'https://download.jetbrains.com/idea/idea-{version}-aarch64.exe',
		],
		releaseNotes: {
			source: 'json',
			sourceUrl:
				'https://data.services.jetbrains.com/products/releases?code=IIU&latest=true&type=release',
			path: 'IIU.0.whatsnew',
			nestedSource: 'html',
			cleanup: false,
			releaseNotesUrl: '{data.IIU.0.notesLink}',
		},
	}),
	// The releases API names each EAP build and links its YouTrack release notes article.
	'JetBrains.IntelliJIDEA.Ultimate.EAP': defineShard({
		strategy: async () => {
			const { IIU } = (await fetch(
				'https://data.services.jetbrains.com/products/releases?code=IIU&type=eap&latest=true',
			).then((response) => response.json())) as { IIU: Release[] };
			const release = IIU[0];
			if (!release) throw new Error('No IntelliJ IDEA EAP release found');

			return { version: release.build, data: { release } };
		},
		urls: ({ data: { release } }) => [
			release.downloads.windows!.link,
			release.downloads.windowsARM64!.link,
		],
		releaseNotes: ({ data: { release } }) =>
			release.notesLink ? { releaseNotesUrl: release.notesLink } : {},
	}),
};
