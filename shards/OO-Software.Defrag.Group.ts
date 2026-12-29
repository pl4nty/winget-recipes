export default {
	'OO-Software.Defrag.Professional': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/download/current/oodefragpro',
			regex: /Version: (?<version>\d+\.\d+\.\d+),/i,
		},
		urls: [
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_pro_eng_x64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_pro_deu_x64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_pro_eng_arm64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_pro_deu_arm64.msi',
		],
	}),
	'OO-Software.Defrag.Server': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/oodefrag-corporate',
			regex: /"softwareVersion":"(\d+\.\d+\.\d+)"/i,
		},
		urls: [
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_server_eng_x64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_server_deu_x64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_server_eng_arm64.msi',
			'https://package.oo-software.com/winget/defrag/{version}/oodefrag_{version}_server_deu_arm64.msi',
		],
	}),
};
