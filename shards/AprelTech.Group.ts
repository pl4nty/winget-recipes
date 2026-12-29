function aprelTech(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://apreltech.com/Downloads/${file}.msi`],
		state: {
			source: 'response-header',
			url: `https://apreltech.com/Downloads/${file}.msi`,
			header: 'content-length',
		},
		replace: true,
	});
}

export default {
	'AprelTech.PowerManager': aprelTech('PowerManagerSetup'),
	'AprelTech.SilentInstallBuilder': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://apreltech.com/SilentInstallBuilder/Doc/Introduction/Versions',
			regex: /<h2>v(\d+\.\d+\.\d+)<\/h2>/i,
		},
		version: '{version}.0',
		urls: ['https://apreltech.com/Downloads/SibSetup.msi'],
		releaseNotes: {
			releaseNotesUrl: 'https://apreltech.com/SilentInstallBuilder/Doc/Introduction/Versions',
		},
	}),
	'AprelTech.SilentInstallBuilder.Beta': aprelTech('SibSetupBeta'),
};
