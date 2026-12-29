export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://omnitruck.chef.io/stable/chef-workstation/metadata/?p=windows&pv=10.0.22000&v=latest&m=x86_64&prerelease=false&nightlies=false',
		regex: /chef-workstation-(\d+(?:[._]\d+)+)-1-x64\.msi/i,
	},
	urls: [
		'https://packages.chef.io/files/stable/chef-workstation/{version}/windows/10/chef-workstation-{version}-1-x64.msi',
	],
});
