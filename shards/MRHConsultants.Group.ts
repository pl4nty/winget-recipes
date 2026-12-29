function mrhConsultants(p: string, name: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://atticsuite.com/dl.php?p=${p}&f=msi`],
			regex: new RegExp(String.raw`\/downloads\/${name}-(\d+(?:\.\d+)+)\.msi$`, 'i'),
		},
	});
}

function mrhConsultantsRedirectMatch(p: string, name: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://atticsuite.com/dl.php?p=${p}&f=msi`],
			regex: new RegExp(String.raw`\/downloads\/${name}-(?<version>\d+(?:\.\d+)+)\.msi$`, 'i'),
		},
	});
}

export default {
	'MRHConsultants.ChatAttic': mrhConsultants('cht', 'ChatAttic'),
	'MRHConsultants.ContactAttic': mrhConsultantsRedirectMatch('con', 'ContactAttic'),
	'MRHConsultants.DocAttic': mrhConsultantsRedirectMatch('doc', 'DocAttic'),
	'MRHConsultants.EmailAttic': mrhConsultants('eml', 'EmailAttic'),
	'MRHConsultants.PictureAttic': mrhConsultants('pic', 'PictureAttic'),
};
