export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aleixenandros',
		repo: 'Rustty',
	},
	urls: [
		'https://github.com/Aleixenandros/Rustty/releases/download/v{version}/Rustty_{version}_x64.msi',
	],
});
