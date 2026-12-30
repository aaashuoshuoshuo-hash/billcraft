/**
 * BillCraft (账单工坊) — Owner Monetization & Brand Configuration
 * Production build wired to Afdian checkout & salted SHA-256 license hash verification.
 */
window.BILLCRAFT_CONFIG = {
  brandName: {
    zh: '账单工坊',
    en: 'BillCraft',
  },
  tagline: {
    zh: '几秒生成专业发票与报价单，100% 本地隐私处理',
    en: 'Clean invoices & quotes in seconds. 100% local & private.',
  },
  supportEmail: '',
  websiteUrl: 'https://aaashuoshuoshuo-hash.github.io/billcraft/',

  pricing: {
    proOneTimeUSD: '$12',
    proOneTimeCNY: '¥29',
    proOriginalUSD: '$29',
    proOriginalCNY: '¥59',
  },

  checkoutUrls: {
    global: '',
    cn: 'https://afdian.com/item/fe8bf29e044611f2aece52540083324c',
  },

  demoKey: '',
  _salt: "billcraft_v1_salt_2026:",
  _validHashes: new Set(["00688dcd23105576", "0251e2ebbef06842", "02e062895a783d08", "03306fc3b8f9c27f", "05b1e4f442e81c40", "0793641ee01b5ed2", "080ea37b912c699e", "083bc96c73178f59", "085d6e2366da2802", "0a7de40531282148", "0dd8e8a21b389bca", "0e002acf8cec7a8e", "0ebcc600e1255ad7", "0efdda6ad8db77f5", "13126ff439ac5be0", "16f4c8e080ea7767", "182538568de70f02", "1853cdfff13c58dd", "18d866fb6b9ecfef", "1933a1bbedad5ab3", "195c2a3022d86812", "1d298fbbef8763c5", "20362e1791def9c3", "209cc3e831ccfa02", "272c34c6c1bbc3a8", "2981fac8c856acac", "2b674e98a6242e2c", "2e8a353ea222ebea", "31a7fdc98ddddda2", "3214f5560d9adc51", "33e6b0147db47196", "34a95e20a6a161e8", "361199683f1b0527", "3763ab90cae237b5", "37c31ca05dc19240", "3a1c5cd6fc18a01e", "3b708d79b1f144e7", "3d1d214fe62335b1", "3dfbbe957336aaf8", "3fd400282165a50f", "4102b7453fe42311", "414121aca6a5a21a", "4289e56eda36f73b", "441bd07b61d94916", "4940873abc1b663f", "494dfc99ec6f5da0", "4af4b2f33abac2ae", "4b8b8bd8acf30dd4", "4c7a6908d26edc54", "4f5d72cf5684c0cb", "50ca761b099d2d90", "517adece07a58fe1", "53f9d16f3f148957", "555462c758c7dd71", "55f6b43959a8cc5d", "573b2d6dc410a24f", "583a5a135f4cde56", "5b194755733ff33f", "5bee00e03cbbd087", "5d6594e1e890636c", "5dbc2c33fcdf07d8", "6030050ae49bb863", "604c9670f93065e6", "6219b02f36f7b8d7", "64da39e40fefca8e", "662de91b69262313", "66a1b1b79a646b72", "6746ceefdec22228", "6845e453dc7b996f", "6e4721ded8703a82", "71a2cbe4ca1d4846", "726249e30e4c8508", "7400ee667391f1ac", "749cc911969fca18", "754aadd0c2e475d3", "76a6f3256dabdc74", "774469a05655fa04", "7778b3fac9eaf429", "77ffcdab1c93fc92", "783abf7270a9fbc6", "793b04aa0b52c888", "7c5c61853dbfff54", "7ce8c86f4f43ca09", "7dc9251e21674454", "7e09345fdb9b800a", "7e1032daa75bb187", "826d086afa1292f2", "836c72f91b4acf72", "84783b926c968add", "865a8eac64aa3b0c", "86ad18591a672fbb", "86ddc9b716da2a1c", "889afdbec86afce1", "88bac04876b1131c", "8ad83da5fcf122e4", "8c4ca0fbf4eb85bc", "8e29555e1d4c7f81", "8e909f5f1fab1ff0", "9002419a13b23336", "912c6d20d2786546", "92634a888471114f", "92b529e9b7846f5b", "936c1cfbc84ac584", "93a06854878dfd43", "98ebe896892a6a37", "9932b3fd76d0101f", "9f56c7792c50e97c", "a1b348b9ea020c95", "a27822d57e777431", "a429d77cba4b9459", "a7384ec142c85953", "a8beef28e5b21e0b", "aaa5f0c2f57d910a", "ab116ee9876373cc", "ab57fee419348b27", "acb2a445662816eb", "ae8deacff9c90a0c", "b02d62913b1ace27", "b2f92e72a4429285", "b3500f066e6ce32d", "b3a8ac794c5bc6fe", "b4c0b32fbbc623d2", "b6140c2398589617", "b70ad64f535ede3f", "b7c8a7810a581cc9", "b84c507040184c4d", "ba6e1bb918cfd1c8", "ba7062c379e367dd", "bae919d98bfe8894", "bb3505d52c6a47f3", "bcc33d4f976992b4", "bdb545796f9046e6", "be3a70b7baa04d9a", "bf5c51f24544de9c", "c1d21996fdc7e6d5", "c24c146f8d00ccd5", "c2f48b6d98a944ab", "c367f7bae7f93348", "c5612045ffc6959d", "c580729e7aa55167", "c5dd50ea02ded019", "c6fe97569a613c16", "c70ef6b9c131813c", "c961747d2363b4fc", "ca07e4f9de67386b", "cacecb55db955740", "cb432ed3b15292c3", "ce531fd4db2818c0", "cebc533abc5732bc", "cf9b8b2c9a4d4379", "d10b94cbc648787d", "d12b9c39c2f35e0a", "d1804acba7625f8a", "d2beb8e6c9b01710", "d2fe4e066305503d", "d4493bb4fe81561a", "d697667620e888a7", "d76cf091fe898018", "d8903d062ade7398", "d95d9a80690fe718", "dabdfbabc3bbd571", "dc4d57daeb9d71b5", "dc8f5211a0f11b91", "de36de4a88e6d598", "de93c2023bd38f6b", "decac286843793db", "e024a9833fd1b65c", "e081b825c6890010", "e099bbd688688765", "e0bb154ee9bcc3bf", "e149394518d0497f", "e29b3f2e25038fb7", "e3519afd63c1d769", "e3f5e7d214983e82", "e5702c4730d6966e", "e7a0ecbd3a90d1af", "e8395c2c7fde44ca", "e91533bd842c869e", "eae62d6deb4e24a4", "ebbc0651d1b919cf", "ec0adb110bc9d303", "ecda78fada87ebfa", "ede7ffe86fba8f7f", "ef32d01bff608815", "f0bc66b5275016e6", "f422fa3ff26a4e7e", "f662766d2fb81b77", "f6890f555c5c6c32", "f77d6923f030844d", "f7edaf8fe95da2ba", "f8d5f3e2b132b7ef", "f963c76d7c08825b", "fb2447e1ba53ae11", "fb9800debe509e4e", "fbe7894b18b4949f", "fbedb3873f1aeaa3", "fc0c30a90b7b5134", "fd802a0992b93ae7", "ff165b8a95721025", "ff2e996877909325"]),

  verifyLicenseKey: async function (rawKey) {
    const key = String(rawKey || '').trim().toUpperCase();
    if (!key) return { valid: false, message: 'EMPTY' };

    const pattern = /^BC-PRO-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    if (!pattern.test(key) || key.endsWith('-DEMO')) {
      return { valid: false, message: 'INVALID' };
    }

    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(this._salt + key);
      const buf = await crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 16);
      if (this._validHashes.has(hex)) {
        return { valid: true, tier: 'pro', demo: false };
      }
      return { valid: false, message: 'INVALID' };
    }

    return { valid: false, message: 'INVALID' };
  },
};
