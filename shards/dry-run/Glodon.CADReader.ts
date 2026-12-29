export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cadreader.glodon.com/query/update/cadpc?clientVersion=3.4.3.12&cadpcClientBits=32',
		path: 'data.version',
	},
	urls: ['https://yuntu-f.fastcadreader.com/cad/app/CADReaderIntl_{version}.exe'],
});
