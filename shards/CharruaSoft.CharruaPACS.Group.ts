function charruaPACS(file: string, name: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://charruasoft.com/products/downloads/charruapacs${file}.zip`,
				nestedInstallerMatches: [`charruapacs_${name}_`],
			},
		],
		state: {
			source: 'response-header',
			url: `https://charruasoft.com/products/downloads/charruapacs${file}.zip`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'CharruaSoft.CharruaPACS.Advanced': charruaPACS('_adv', 'adv_install64'),
	'CharruaSoft.CharruaPACS.Basic': charruaPACS('', 'install'),
};
