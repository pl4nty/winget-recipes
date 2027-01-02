export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['https://packages.chef.io/files/stable/inspec/6.8.24/windows/8/inspec-6.8.24-1-x64.msi'],
});
