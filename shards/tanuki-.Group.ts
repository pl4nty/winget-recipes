function tanuki(folder: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://github.com/nodchip/tanuki-/releases/download/tanuki-${folder}.msi`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: `https://github.com/nodchip/tanuki-/releases/download/tanuki-${folder}.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'tanuki-.tanuki-dr4': tanuki('dr4/tanuki-dr4'),
	'tanuki-.tanuki-wcsc33': tanuki('wcsc33-2023-05-04/tanuki-wcsc33'),
};
