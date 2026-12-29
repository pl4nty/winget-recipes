function charruaSoft(file: string, name: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://charruasoft.com/products/downloads/${file}.zip`,
				nestedInstallerMatches: [name],
			},
		],
		state: {
			source: 'response-header',
			url: `https://charruasoft.com/products/downloads/${file}.zip`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'CharruaSoft.CharruaPACS.Advanced': charruaSoft('charruapacs_adv', 'charruapacs_adv_install64_'),
	'CharruaSoft.CharruaPACS.Basic': charruaSoft('charruapacs', 'charruapacs_install_'),
	'CharruaSoft.CharruaWorklistServer': charruaSoft('worklist', 'WLS_install.exe'),
	'CharruaSoft.PrintSCP': charruaSoft('printscp', 'printscp_install.exe'),
};
