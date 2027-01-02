export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: [
			'https://im-ak.solidworks.com/2026/GetAkamaiURL.aspx?sn=MjAyNjEyMjkwODA2NDZGUkVFUFJPRFVDVA==&key=10AA78EDBC347316099AFA2A233A23CE&subpath=nonsecure/edrawings/e2027sp0/35.0.0.5100-YGGX055N/pfw&filename=eDrawingsFullAllX64.exe&domain=dl-ak.solidworks.com',
		],
		regex: /eDrawingsFullAllX(\d+(?:[._-]\d+)*)/i,
	},
});
