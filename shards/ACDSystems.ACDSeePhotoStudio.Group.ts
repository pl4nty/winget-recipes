function acdSeePhotoStudio(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.acdsee.com/en/products/photo-studio-${page}/`,
			regex: new RegExp(
				String.raw`fusion-toggle-heading>(\d+(?:\.\d+)+)<[\s\S]*?href=https:\/\/dl\.acdsystems\.com\/acdsee\/en\/(?<file>acdsee-photo-studio-${page}-\d+(?:-\d+)+-win-en\.exe)`,
				'i',
			),
		},
		urls: [
			{
				url: 'https://dl.acdsystems.com/acdsee/en/{captures.file}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.acdsee.com/en/support/photo-studio-${page}/changelog/`,
		},
	});
}

export default {
	'ACDSystems.ACDSeePhotoStudio.Home': acdSeePhotoStudio('home'),
	'ACDSystems.ACDSeePhotoStudio.Professional': acdSeePhotoStudio('professional'),
	'ACDSystems.ACDSeePhotoStudio.Ultimate': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.acdsee.com/en/products/photo-studio-ultimate/',
			regex:
				/dl\.acdsystems\.com\/acdsee\/en\/(?<file>acdsee-photo-studio-ultimate-(?<version>\d+(?:-\d+)+)-win-en\.exe)/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://dl.acdsystems.com/acdsee/en/{captures.file}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.acdsee.com/en/support/photo-studio-ultimate/changelog/#:~:text=Version-,{version},-(',
		},
	}),
};
