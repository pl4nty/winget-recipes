export default {
	'ParanoiaWorks.PEC': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://paranoiaworks.com/download/',
			regex: /href="paranoia-error-correction-(\d+(?:\.\d+)+)-windows\.zip"/i,
		},
		urls: ['https://paranoiaworks.com/download/paranoia-error-correction-{version}-windows.zip'],
	}),
	'ParanoiaWorks.PFTE': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://paranoiaworks.com/download/',
			regex: /ParanoiaFileTextEnc-(\d+(?:\.\d+)+)\.msi"/i,
		},
		urls: ['https://paranoiaworks.com/download/ParanoiaFileTextEnc-{version}.msi'],
	}),
};
