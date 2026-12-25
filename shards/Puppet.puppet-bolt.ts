export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloads.puppetlabs.com/windows/puppet/',
		regex: /href="puppet-bolt-(\d+\.\d+\.\d+)-x64\.msi"/i,
	},
	urls: ['https://downloads.puppetlabs.com/windows/puppet/puppet-bolt-{version}-x64.msi'],
});
