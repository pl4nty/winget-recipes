export default {
	'BitSum.ProcessLasso': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://dl.bitsum.com/files/processlasso-releases.json',
			regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"channel":\s*"final"/i,
		},
		urls: [
			'https://dl.bitsum.com/files/processlassosetup32.exe',
			'https://dl.bitsum.com/files/processlassosetup64.exe',
		],
	}),
	'BitSum.ProcessLasso.Beta': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://dl.bitsum.com/files/processlasso-releases.json',
			regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"channel":\s*"beta"/i,
		},
		urls: ['https://dl.bitsum.com/files/beta/processlassosetup64.exe'],
	}),
};
