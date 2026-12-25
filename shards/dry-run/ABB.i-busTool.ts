export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://search.abb.com/library/Download.aspx?DocumentID=9AKK106354A1779&Action=Launch'],
		regex:
			/library\.e\.abb\.com\/(?<path>public\/[0-9a-f]+\/i-bus%20Tool%20(?<version>\d+(?:\.\d+){2,})\.msi)/i,
	},
	urls: ['https://library.e.abb.com/{captures.path}'],
});
