export default {
	'SFLinux.Jami': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://dl.jami.net/windows/version',
			regex: /(?<build>\d{12})/i,
		},
		version: {
			source: 'display',
		},
		state: {
			source: 'value',
			value: '{captures.build}',
		},
		urls: ['https://dl.jami.net/windows/archive/jami_x86_64-{captures.build}.msi'],
	}),
	'SFLinux.Jami.Beta': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://dl.jami.net/windows/beta/version',
			regex: /(?<build>\d{12})/i,
		},
		version: {
			source: 'display',
		},
		state: {
			source: 'value',
			value: '{captures.build}',
		},
		urls: ['https://dl.jami.net/windows/beta/archive/jami_x86_64_beta-{captures.build}.msi'],
	}),
};
