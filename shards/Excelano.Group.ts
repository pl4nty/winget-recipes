function excelano(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'excelano',
			repo: 'xfiles',
		},
		urls: [
			`https://github.com/excelano/xfiles/releases/download/{github.rawTag}/${file}_{version}_windows_amd64.zip`,
		],
	});
}

export default {
	'Excelano.xcp': excelano('xcp'),
	'Excelano.xfind': excelano('xfind'),
	'Excelano.xftp': excelano('xftp'),
	'Excelano.xsync': excelano('xsync'),
	'Excelano.xtree': excelano('xtree'),
};
