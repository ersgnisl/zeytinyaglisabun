export type BlogSection = {
  heading: string
  body: string
}

export type BlogArticle = {
  slug: string
  era: string
  badge: string
  title: string
  metaTitle: string
  metaDesc: string
  image: string
  alt: string
  readTime: string
  intro: string
  sections: BlogSection[]
  conclusion: string
  related: string[] // max 2 slug
}

export const blogArticles: Record<string, BlogArticle> = {
  mezopotamya: {
    slug: 'mezopotamya',
    era: 'M.Ö. 2800',
    badge: 'Mezopotamya',
    title: 'Sabunun Doğuşu: Mezopotamya\'dan Gelen 4800 Yıllık Reçete',
    metaTitle: 'Zeytinyağlı Sabunun Tarihi: Mezopotamya\'dan Gelen 4800 Yıllık Reçete',
    metaDesc:
      'Zeytinyağlı sabun nasıl icat edildi? M.Ö. 2800\'den kalma Sümer kil tabletleri ve insanlığın ilk sabun reçetesi.',
    image: 'gorsel10',
    alt: 'Mezopotamya çivi yazılı kil tablet zeytinyağlı sabun tarihi',
    readTime: '7 dk okuma',
    intro:
      'M.Ö. 2800 yılında, iki büyük nehir arasındaki verimli topraklarda bir keşif gerçekleşti. Sümerler, zeytinyağı ve kül karışımının giysileri, derileri ve yaraları temizlediğini fark etti. Bu keşif, insanlık tarihinin en önemli hijyen devrimlerinden birinin fitilini ateşleyecekti. Zeytinyağlı sabunun 4800 yıllık yolculuğu burada başlar.',
    sections: [
      {
        heading: 'Kil Tabletteki İlk Reçete: Tello Kazıları',
        body: 'Günümüzden yaklaşık 4800 yıl önce yazılmış bir Sümer kil tableti, insanlığın bilinen en eski sabun tarifini barındırır. Antik Lagash kentinin kalıntıları olan Tello\'da (günümüz Irak\'ı) gerçekleştirilen arkeolojik kazılarda bulunan bu tablet, M.Ö. 2500\'e tarihlenmektedir ve çivi yazısıyla kazınmış metin "su, kül ve yağ" karışımının hazırlanışını ve kullanımını açıklar. Sabunun tarihi kayıtları, yalnızca temizlikle değil; tıbbi tedavi ve ritüel arınmayla da ilgilidir. Bir diğer önemli kaynak ise M.Ö. 2200\'e ait Babil kil tabletleridir; bu tabletlerde yağ ve kül karışımından elde edilen maddenin yün yıkama ve deri hastalıklarını tedavi etmek amacıyla kullanıldığı belgelenmiştir.',
      },
      {
        heading: 'Mısırlılar da Biliyordu',
        body: 'Mezopotamya\'nın çok ötesinde, Nil kıyısında da benzer keşifler yaşanıyordu. M.Ö. 1550\'ye tarihlenen Ebers Papirüsü, bitkisel ve hayvansal yağların alkalin maddelerle birleştirilmesinden elde edilen bir sabunun cilt hastalıklarının tedavisinde kullanıldığını belgelemektedir. Mısırlılar sabunu hem kişisel bakım hem de ölü balmumlamasında işlevsel bir araç olarak gördü. Bu ikili kullanım, sabuna kutsal bir anlam yükledi. Ayrıca M.Ö. 1500\'den kalma Kahun Papirüsü, sabunun tekstil sektöründe keten kumaş temizliğinde kullanıldığına işaret eder; bu, hijyen ötesinde sabunun endüstriyel potansiyelinin çok erken fark edildiğini gösterir.',
      },
      {
        heading: 'Kül mü, Karbonat mı? Saponifikasyonun Kimyası',
        body: 'Antik sabun yapımında kullanılan "kül suyu", aslında sodyum veya potasyum hidroksit içeren alkalin bir çözeltiydi. Yağ molekülleri (trigliseritler) bu kuvvetli bazla tepkimeye girince iki ürün oluşur: sabun (yağ asidi tuzları) ve gliserin. Bu kimyasal reaksiyon bugün saponifikasyon olarak adlandırılır ve zeytinyağlı sabun yapımının özüdür. Sümerler kimyayı bilmese de doğanın bu dönüşümünü keşfetmiş ve pratiğe uygulamıştı. Bitki küllerinden elde edilen potasyum hidroksit (potas) yumuşak sabun verirken, deniz yosunundan ya da kayadan elde edilen sodyum bileşikleri daha sert kalıp sabun oluşturuyordu. Bu basit kimyasal prensip 4800 yıldır değişmedi.',
      },
      {
        heading: 'Zeytinyağı: Sabunun En Değerli Hammaddesi',
        body: 'Tüm hayvansal ve bitkisel yağlar saponifiye edilebilir; ancak zeytinyağı özel bir konuma sahiptir. Yüksek oleik asit (%55–83) içeriği, zeytinyağıyla yapılan sabunu özellikle yumuşak ve nemlendiricin kılar. Erken hasat zeytinlerden elde edilen yağ, polifenol konsantrasyonu bakımından daha da zengindir; günümüzde PMC\'de (PubMed Central) yayımlanan bilimsel çalışmalar zeytinyağının hidroksitirozol, tirozol ve oleokantal gibi bileşenlerinin fibroblast aktivitesini artırdığını ve cilt bariyerini güçlendirdiğini ortaya koymaktadır. Antik Mezopotamya ustaları muhtemelen en ucuz yerel yağı kullanıyordu; ancak Akdeniz havzasında zeytinyağının dominant olması, bölgenin sabun tarihini de şekillendirdi.',
      },
      {
        heading: 'Fenikeli Tüccarlar: Sabunun İlk Küresel Taşıyıcıları',
        body: 'M.Ö. 600 yılı civarında Fenikeliler, tarihin bilinen en etkin deniz tüccarları olarak Akdeniz\'de faaliyet gösteriyordu. Günümüz Lübnan\'ının kıyı şeridinde konuşlanan bu ticaret ustaları, Mezopotamya ve Mısır\'dan öğrendikleri sabun yapım tekniklerini Kuzey Afrika\'dan İber Yarımadası\'na taşıdı. Fenike yazıtlarından derlenen kanıtlar, sabunun o dönemde değerli bir ticaret malı olarak zeytinyağı, boyar maddeler ve baharat gibi kalemlerle birlikte el değiştirdiğini ortaya koyar. Bu ticaret ağı, sabun kültürünü o zamanın dünya coğrafyasına yaydı ve Akdeniz\'i "sabun uygarlıklarının denizi" haline getirdi.',
      },
    ],
    conclusion:
      'Mezopotamya\'nın kil tabletlerindeki o ilk reçeteden bu yana 4800 yıl geçti. Ama zeytinyağı ve alkalin baz reaksiyonu değişmedi. Diora Kimya\'nın Gaziantep\'teki üretim tesisinde dönen bakır kazanlar, aynı kimyanın modern yorumudur. Sabun, insanlığın en eski ve en güvenilir dost maddelerinden biridir.',
    related: ['roma', 'halep-akdeniz'],
  },

  roma: {
    slug: 'roma',
    era: 'M.S. 77',
    badge: 'Roma İmparatorluğu',
    title: 'Roma Hamamları ve Zeytinyağlı Sabunun Altın Çağı',
    metaTitle: 'Roma Hamamları ve Zeytinyağlı Sabun: Antik Dünyadan Modern Temizliğe',
    metaDesc:
      'Plinius\'un Naturalis Historia eserinden Roma hamamlarına: zeytinyağlı sabunun antik Roma\'daki yeri, strigil geleneği ve Germen kabilelerinin sabun mirası.',
    image: 'gorsel10',
    alt: 'Antik Roma hamamları zeytinyağlı sabun kullanımı',
    readTime: '6 dk okuma',
    intro:
      'M.S. 77 yılında, Roma\'nın en önemli ansiklopedi yazarlarından Plinius the Elder, "Naturalis Historia" adlı dev eserinde sabuna ayrı bir bölüm ayırdı. Bu, zeytinyağlı sabunun yalnızca bir temizlik malzemesi olmadığını, dönemin entelektüel dünyasında ciddiye alınan bir tıbbi ve toplumsal olgu haline geldiğini gösterir. Ancak ilginç bir paradoks vardır: Antik Roma\'da temizliğin asıl aracı sabun değil, zeytinyağı ve strigil kombinasyonuydu.',
    sections: [
      {
        heading: 'Plinius ve Önemli Bir Ayrım: Sabun Kimin İcadı?',
        body: 'Plinius the Elder, Naturalis Historia\'nın 28. kitabında sabunu "Germen kabilelerinin bulduğu, saç boyamak ve şekillendirmek için kulllandıkları bir yağ ve kül karışımı" olarak tanımlar. Bu kritik noktaya dikkat etmek gerekir: Plinius\'un döneminde sabun, Romalılar tarafından öncelikle saç bakımı için kullanılıyordu, yani bir kozmetik ürün olarak görülüyordu. Temizlik amacıyla vücuda uygulanması ise çok daha sonraki bir gelişmedir. Plinius ayrıca sabunun hem katı hem sıvı formlarından bahseder ve kuzeyden gelen "sapo"nun Akdeniz zeytinyağı sabununa kıyasla farklı bir hammadde yapısına sahip olduğunu vurgular.',
      },
      {
        heading: 'Strigil ve Zeytinyağı: Romalıların Gerçek Temizlik Ritüeli',
        body: 'Antik Roma\'da cilt temizliğinin gerçek kahramanı sabun değil, strigil\'di. Bu, bronz ya da demir gibi metallerden yapılmış, eğri biçimli bir kazıyıcı aletti. Romalılar hamamda önce tüm vücutlarına zeytinyağı sürerdi; bu yağ kiri ve terileri tutarak yüzeye çekerdi. Ardından strigil yardımıyla beden boydan boya kazınır, yağ, ter ve kir birlikte vücuttan sıyrılırdı. ResearchGate\'de yayımlanan "Antik Roma Gündelik Hayatında Hijyen" başlıklı Türkçe akademik makale, bu uygulamanın Romalı hijyen anlayışının merkezinde yer aldığını doğrulamaktadır. Bu bağlamda zeytinyağı, yalnızca besin değil, tarihte ilk "temizleme yağı" olarak da karşımıza çıkar.',
      },
      {
        heading: 'Thermae: Sabunun Toplumsal Sahnesi',
        body: 'Roma\'nın büyük halk hamamları, thermae, yalnızca yıkanma mekânları değildi. Toplumsal yaşamın, müzakerelerin, rekabetlerin ve ritüellerin gerçekleştiği kamusal alanlardı. Caracalla Hamamları aynı anda 1600 kişiye, Diocletian Hamamları ise 3000\'e yakın kişiye hizmet verebiliyordu. Bu hamamlarda farklı sıcaklık odaları mevcuttu: frigidarium (soğuk), tepidarium (ılık) ve caldarium (sıcak). İmparatorluk döneminin sonlarına doğru sabun kullanımı yaygınlaştı; sabun ve zeytinyağı bir statü sembolü haline geldi. Kaliteli sabun ayrıcalıklı sınıfın işaretiydi; halk hamamlarında ise daha ucuz yağ sabunları kullanılırdı.',
      },
      {
        heading: 'Askerler ve Sabun: Hijyen ile Zafer Arasındaki Bağ',
        body: 'Roma Lejyonları\'nın operasyonel etkinliği yalnızca strateji ve disiplinle değil, hijyenle de ilgiliydi. Uzun seferlerde yaralı askerlerin tedavisinde zeytinyağlı sabun antiseptik amaçlı kullanılırdı; yara temizliğinde strigil+yağ kombinasyonunun yanı sıra sabun da yer buluyordu. Askeri tıp belgelerinde sabunun düzenli olarak yer aldığı görülmektedir. Roma ordusunun hijyen altyapısı, o döneme ait ordular arasında istisnai bir seviyedeydi; düzenli banyo, temiz su kaynakları ve kalıp sabun lejyon cephaneliğinin bir parçasıydı. Bu bağlamda zeytinyağlı sabun, Akdeniz\'de zaferden zafere koşan bir imparatorluğun görünmez sağlık altyapısının parçasıydı.',
      },
      {
        heading: '"Sapo" Kelimesinin Kökeni',
        body: 'Türkçedeki "sabun" ve pek çok Avrupa dilindeki karşılıkları (İngilizce: soap, Fransızca: savon, İtalyanca: sapone) Latince "sapo" sözcüğünden türer. Etimolojik araştırmacılar "sapo"nun Germen "saipon" köküne dayandığını öne sürer; bu da Plinius\'un "Germen icadı" tespitini dilbilimsel açıdan destekler. Kelimeler iz sürülen en güvenilir tarihçilerdir. Bu dilbilimsel yolculuk, zeytinyağlı sabunun ne denli geniş coğrafyalarda kültürlerarası bir alışveriş nesnesi olduğunu gösterir: Germen ormanlarından Akdeniz limanlarına, buradan da İpek Yolu\'na uzanan bir sözcük.',
      },
    ],
    conclusion:
      'Roma İmparatorluğu çökmüş olabilir; ancak thermae kültürünün miras bıraktığı temizlik anlayışı Akdeniz\'de kök saldı. Strigil\'in yerini bugün zeytinyağlı sabun aldı; ama ilke aynı: doğal yağın cildi besleyerek temizlemesi. Bu miras, Halep üzerinden Avrupa\'ya taşındı, Marsilya\'da endüstrileşti ve bugün Gaziantep\'ten dünyaya gönderilmeye devam etmektedir.',
    related: ['mezopotamya', 'halep-akdeniz'],
  },

  'halep-akdeniz': {
    slug: 'halep-akdeniz',
    era: 'M.S. 8. Yüzyıl',
    badge: 'Halep & Akdeniz',
    title: 'Halep\'in Altın Mirası: Zeytinyağlı Sabunun Akdeniz\'e Yayılışı',
    metaTitle: 'Halep Sabunu ve Akdeniz Mirası: Zeytinyağlı Sabunun Dünyaya Yayılışı',
    metaDesc:
      'UNESCO 2024 insanlık mirası listesindeki Halep sabununun tarihi, zeytinyağı ve defne yağı karışımının Haçlı Seferleri ile Avrupa\'ya taşınması ve Marsilya geleneğinin doğuşu.',
    image: 'gorsel11',
    alt: 'Halep zeytinyağlı sabunu Akdeniz mirası tarihi görsel',
    readTime: '8 dk okuma',
    intro:
      'Suriye\'nin kadim şehri Halep, binlerce yıldır dünyanın en değerli sabunlarından birinin evidir. Halep sabunu (Ghar sabunu) hem zeytinyağı hem de nadir bulunan defne yağını bir araya getirir. Aralık 2024\'te UNESCO bu kadim mirası insanlığın somut olmayan kültürel mirası listesine aldı. Haçlı Seferleri aracılığıyla Avrupa\'ya taşınmış, Marsilya ve Venedik\'te köklü bir endüstrinin temelini atmış, zeytinyağlı sabun geleneğini kıtalara yaymıştır.',
    sections: [
      {
        heading: 'Halep Sabununun Efsanevi Tarifi',
        body: 'Klasik Halep sabunu iki yağdan oluşur: zeytinyağı ve defne yağı (Laurus nobilis). Defne yağı oranı %5 ile %55 arasında değişebilir; yüksek defne yağlı sabunlar daha değerli kabul edilir. Zeytinyağı sabunu yumuşatırken defne yağı antiseptik, antifungal ve balmumu benzeri koruyucu özellikler katar. Pişirme işlemi tamamlandıktan sonra sabun kalıpları yeraltı mağaralarında 9 aya kadar olgunlaştırılır; bu süreçte dış yüzey kahverengiye dönerken iç kısım açık yeşil kalır. Osmanlı döneminde Halep sabunu, saray hazinelerinde ticaret malı olarak değer biçilirdi. İpek Yolu kervanları ipeği ve baharatı taşıdığı gibi Halep sabununu da Orta Asya\'ya, Mısır\'a ve Avrupa\'ya taşıdı.',
      },
      {
        heading: 'Haçlı Seferleri: Zeytinyağlı Sabunun Avrupa\'ya Geçişi',
        body: '11. ve 13. yüzyıllar arasındaki Haçlı Seferleri, Doğu-Batı arasında mal, fikir ve kültür alışverişinin en yoğun dönemlerinden birini oluşturdu. Filistin ve Suriye\'de kamplar kuran Avrupalı şövalyeler, Halep ve çevresinin zeytinyağlı sabunuyla tanıştı. Çekingen olduğu bilinen bu temastan geriye kalan en önemli miras, sabun kültürüdür. Haçlı dönüşleri "Doğu\'nun temizlik anlayışı"nı Fransa, İtalya ve İspanya\'ya taşıdı. O dönemin Avrupa\'sında yaygın olan lye suyu ile hayvansal yağ sabununun yerini zeytinyağlı, köpüklü ve hafif kokulu Halep sabunu aldı.',
      },
      {
        heading: 'Marsilya\'nın Yükselişi: Halep Geleneğinin Batı Yorumu',
        body: 'Fransa\'nın güney limanı Marsilya, 14. yüzyıldan itibaren zeytinyağlı sabun üretiminde Avrupa\'nın merkezi haline geldi. Bölgenin Provence zeytinliklerinden elde edilen yağ, Halep\'ten öğrenilen tekniklerle birleşince "Savon de Marseille" doğdu. 1688\'de Fransız Kraliyet Fermanı, Marsilya civarındaki sabunların zeytinyağı dışında hammadde kullanmasını yasakladı. Bu yasal güvence, markanın otantikliğini yüzyıllarca korudu. Bugün bir Savon de Marseille kalıbı, köklerini tam da Halep\'in kadim atölyelerine dayandırır.',
      },
      {
        heading: 'Venedik\'in Sabun Monopolü',
        body: 'Ortaçağ\'da Venedik, Akdeniz ticaretinin en güçlü aktörlerinden biriydi. Venedik tüccarları hem Halep sabununu ithal etti hem de kendi üretimlerini geliştirdi. "Bianco" (beyaz) Venedik sabunu zeytinyağından, daha ucuz "verde" (yeşil) sabun ise zeytin posasından yapılırdı. Bu ayrım bugün hâlâ geçerlidir: hakiki zeytinyağlı sabun açık krem renktedir, yeşil olanlar prina (posadan) elde edilir. Venedik, bu ticaret sayesinde hem hammadde hem mamul sabun ticaretinden büyük kazanç sağladı ve sabunu Orta Avrupa\'ya taşıyan asıl köprü oldu.',
      },
      {
        heading: 'UNESCO 2024: Aralık\'ta Tarihi Tescil',
        body: 'Aralık 2024\'te Paraguay\'da gerçekleştirilen UNESCO Somut Olmayan Kültürel Miras Komitesi toplantısında önemli bir karar alındı: Halep sabunu üretim geleneği (Ghar sabunu) insanlığın somut olmayan kültürel mirası listesine alındı. France24 ve UNESCO resmi kaynaklarının bildirdiğine göre bu tescil, Suriye savaşının bu mirası yok etme tehlikesine karşı alınan koruyucu bir önlem niteliğindedir. Hâlen yaklaşık 10 geleneksel Halep sabunu fabrikasının ayakta olduğu tahmin edilmektedir; bunların önemli bir kısmı Türkiye\'ye, özellikle de Güneydoğu Anadolu\'ya taşınmış olan ustalar tarafından işletilmektedir. Bu coğrafi yakınlık, Gaziantep\'i Halep geleneğinin doğal devamı konumuna taşımaktadır.',
      },
    ],
    conclusion:
      'Halep\'in kurumsal mirası, zeytinyağlı sabunun yalnızca bir temizlik ürünü değil, medeniyet aktarımının bir aracı olduğunu kanıtlar. UNESCO\'nun 2024\'te verdiği tescil kararı bu gerçeği resmi olarak onayladı. Diora Kimya\'nın Gaziantep\'teki üretimi de bu köklü Akdeniz geleneğinin modern ve yaşayan bir halkasıdır.',
    related: ['roma', 'gliserin'],
  },

  gliserin: {
    slug: 'gliserin',
    era: 'Doğal Bilim',
    badge: 'Gliserin & Bilim',
    title: 'Doğal Gliserin: Cildinizin En İyi Dostu Neden Sentetik Sabunlarda Yok?',
    metaTitle: 'Doğal Gliserin Nedir? Zeytinyağlı Sabunda Gizli Nem Sırrı',
    metaDesc:
      'Saponifikasyon sırasında oluşan doğal gliserin nedir, neden endüstriyel sabunlarda çıkarılır ve 2024 PLOS One çalışması doğal sabunun SLS\'ten 13 kat daha az toksik olduğunu nasıl kanıtladı?',
    image: 'gorsel12',
    alt: 'Doğal gliserin zeytinyağlı sabun bilimi laboratuvar',
    readTime: '6 dk okuma',
    intro:
      'Zeytinyağlı sabun neden cildi kurutmuyor? Kimyagarlara sorsanız tek kelimeyle cevap verirler: gliserin. Bu şeffaf, tatlımsı yapıdaki madde, saponifikasyon (sabunlaşma) reaksiyonunun yan ürünüdür ve doğal sabunun en değerli sırrıdır. Endüstriyel sabun üreticileri ise bu değerli yan ürünü çıkararak kozmetik şirketlerine satmaktadır. 2024 yılında PLOS One\'da yayımlanan bağımsız bir çalışma, doğal sabunun en yaygın sentetik deterjanlardan 13 kat daha az toksik olduğunu bilimsel olarak kanıtladı.',
    sections: [
      {
        heading: 'Saponifikasyon Nedir?',
        body: 'Zeytinyağındaki trigliserit molekülleri, sodyum hidroksit (kostik soda) ile tepkimeye girdiğinde yağ asidi tuzları (sabun) ve gliserol (gliserin) oluşur. Basitleştirmek gerekirse: Yağ + Baz → Sabun + Gliserin. Bu reaksiyon sıcaklığa, karıştırma süresine ve bileşenler arasındaki orana göre farklı hız ve verimde gerçekleşir. Geleneksel kazan pişirme yöntemi, reaksiyonun eksiksiz tamamlanmasını ve gliserinin sabun içinde kırılmamasını sağlar. Tam saponifikasyon için zeytinyağının SAP (saponifikasyon) değeri hesaplanarak baz miktarı hassasça ayarlanmalıdır; deneyimli ustalar bu hesabı nesiller boyu elde edilen bilgiyle yapar.',
      },
      {
        heading: 'Neden Endüstriyel Sabunlarda Gliserin Yok?',
        body: 'Büyük ölçekli endüstriyel sabun üretiminde saponifikasyondan elde edilen gliserin, sabun hamuruna katmandan ayrıştırılır. Nedeni basittir: gliserin kozmetik, ilaç ve gıda endüstrisinde çok yüksek fiyatla satılır. Bir kilogram saf gliserinin piyasa değeri sıradan sabunun çok üzerindedir. Geriye kalan sabun ise kurutucu ve tahriş edici bir hal alır; üreticiler bu kaybı sentetik nemlendirici ve katkı maddeleriyle telafi etmeye çalışır. Bu döngü, doğal sabunun değerini anlamamızı kolaylaştırır: doğal sabun alanlar hem sabun hem de gliserin almış olurken sentetik sabun alanlar ikisini de ayrı ayrı satın almak zorunda kalır.',
      },
      {
        heading: 'PLOS One 2024: Doğal Sabun SLS\'ten 13 Kat Daha Az Toksik',
        body: 'Biyomedikal araştırma dergisi PLOS One\'da 2024 yılında yayımlanan bağımsız bir çalışma, doğal sabun ile sentetik deterjanlar arasındaki toksisite farkını sayısal olarak ortaya koydu. Araştırma, doğal sabunun IC50 değerini (hücrelerin yarısını öldürmek için gereken konsantrasyon) 7,82 mM olarak ölçürken sodyum lauril sülfat (SLS) için aynı değer 0,604 mM olarak belirlendi. Bu, doğal sabunun SLS\'e kıyasla 13 kat daha az sitotoksik olduğu anlamına gelir. Aynı çalışma doğal sabunun biyobozunurluk (biodegradability) açısından da sentetik alternatiflere göre üstün olduğunu ve ekosistemlerde çok daha hızlı parçalandığını gösterdi. Bu bulgular, hem cilt sağlığı hem de çevresel sürdürülebilirlik açısından doğal sabunun tercih edilmesi gerektiğini bilimsel olarak desteklemektedir.',
      },
      {
        heading: 'Gliserinin Cilde ve Cilt Mikrobiyomuna Faydaları',
        body: 'Gliserin, humektan (nemlendirici) sınıfında bir bileşiktir; havadaki nem moleküllerini çekerek cilt yüzeyinde tutar. Aynı zamanda korneosit zarlarına penetre olarak stratum corneum\'u yumuşatır. Bilimsel çalışmalar gliserinin egzama, sedef hastalığı ve atopik dermatit gibi kronik cilt problemlerinde semptomları belirgin biçimde hafifletebildiğini göstermektedir. Bunun ötesinde, doğal sabun cilt mikrobiyomunu da korur. Cilt yüzeyinde yaşayan yararlı bakteri toplulukları (özellikle Staphylococcus epidermidis), sentetik deterjanlara kıyasla doğal sabun kullanıldığında çok daha az tahribata uğrar. Mikrobiyomun bozulması; akne, egzama ve mantar enfeksiyonlarına zemin hazırlarken doğal sabun bu dengeyi koruyarak cildin doğal savunma mekanizmasını destekler.',
      },
      {
        heading: 'Zeytinyağının Katkısı: Oleik Asit, Polifenoller ve Cilt Bariyeri',
        body: 'Gliserinin yanı sıra zeytinyağlı sabun, zeytinyağına özgü başka biyoaktif bileşenler de içerir. 2023\'te PubMed Central\'da yayımlanan bir çalışma, zeytinyağındaki hidroksitirozolün fibroblast aktivitesini artırarak cilt yenilenmesini desteklediğini ortaya koydu. 2025 yılında yayımlanan bir başka PMC araştırması ise extra virgin zeytinyağının cilt bariyer fonksiyonunu güçlendirdiğini ve transepidermal su kaybını (TEWL) azalttığını gösterdi. Oleik asit (Omega-9), cilt lipid bariyerine benzer yapısıyla deri içine kolayca penetre olur. Oleokantal ise antiinflamatuar etkileri nedeniyle kızarıklık ve tahrişe karşı koruma sağlar. Erken hasat zeytinyağı bu bileşenler açısından özellikle zengindir.',
      },
      {
        heading: 'pH Dengesi: Neden 6 Ay Beklenir?',
        body: 'Kazan pişirmeden hemen sonra çıkan sabunun pH\'ı 10-12 civarındadır; bu değer cilt bariyeri için oldukça yüksektir. Güneşte bekleme süreci, karbonatlaşma ve nötralizasyon reaksiyonları aracılığıyla pH\'ı 8-9 bandına indirir. Bu değer, derinin kendi asidik mantosuyla (pH 4,5-5,5) daha uyumludur. Sabır, burada kimyasal bir zorunluluktur; altı aydan önce kullanılan sabun cilt bariyerini zayıflatabilir. Olgunlaşma aynı zamanda sabunun köpük kalitesini de artırır; yeni kesilen sabundaki köpük inceyken 6 ay sonra kremimsi ve yoğun bir his verir.',
      },
    ],
    conclusion:
      'Doğal zeytinyağlı sabundaki gliserin, binlerce yıllık deneyimin bilimle doğrulandığı bir mükemmeliyettir. 2024 PLOS One çalışması bu farkı artık sayısal olarak da kanıtlamıştır. Sabun almak yerine gliserin nemlendirici satın almak, aynı şeyi iki kez ödemeye benzer. Doğal yol her zaman daha kısa ve akıllıdır.',
    related: ['halep-akdeniz', 'diora-mirasi'],
  },

  'diora-mirasi': {
    slug: 'diora-mirasi',
    era: '1964\'ten Bugüne',
    badge: 'Diora Mirası',
    title: 'Gaziantep\'ten Dünyaya: 60 Yıllık Zeytinyağlı Sabun Mirası',
    metaTitle: 'Diora Kimya: Gaziantep\'ten Dünyaya Uzanan 60 Yıllık Sabun Mirası',
    metaDesc:
      'Diora Kimya\'nın 1964\'teki kuruluşundan bugüne: Gaziantep\'te geleneksel kazan pişirme, 3. kuşak yönetim, Halep sabunu geleneğinin devamı, Loles markası ve 60+ ülke ihracat.',
    image: 'gorsel13',
    alt: 'Diora Kimya zeytinyağlı sabun Gaziantep üretim mirası',
    readTime: '5 dk okuma',
    intro:
      '1964 yılında Gaziantep\'te kurulan küçük bir aile atölyesi, bugün 60\'tan fazla ülkeye ürün ihraç eden, 3. kuşak tarafından yönetilen bir şirkete dönüştü. Diora Kimya\'nın hikayesi; sabır, gelenek ve kaliteden taviz vermemenin hikayesidir. Aralık 2024\'te UNESCO\'nun Halep sabunu geleneğini insanlık mirası listesine aldığını duyurması, bu hikayeyi daha da anlamlı kıldı: Gaziantep, bu kadim Akdeniz geleneğinin en canlı devam noktalarından biridir.',
    sections: [
      {
        heading: '1964: Bir Aile Atölyesinin Doğuşu',
        body: 'Diora Kimya\'nın temelleri, kurucunun geleneksel sabun yapımını modern hijyen standartlarıyla buluşturma vizyonuyla atıldı. Gaziantep, köklü ticaret gelenekleri, zanaatkâr mirası ve coğrafi konumuyla bu girişim için biçilmiş kaftandı. Kuzeyden Anadolu\'nun zeytinlikleri, güneyden Halep\'in sabun bilgeliği bu şehirde buluşuyordu. Kuruluşun ilk yıllarında üretim tamamen geleneksel kazan pişirme yöntemiyle yapılıyordu; bakır kazanlar, ahşap kalıplar ve el işçiliği sürecin merkezindeydi. Bu başlangıç, sıradan bir ticari girişimin ötesinde, bölgenin binlerce yıllık sabun kültürünü yaşatma misyonunun da başlangıcıydı.',
      },
      {
        heading: 'Halep Geleneği ve Gaziantep: İki Şehrin Ortak Mirası',
        body: 'Gaziantep ile Halep arasındaki mesafe yalnızca yaklaşık 100 kilometredir. Tarih boyunca bu iki şehir sabun, zeytinyağı ve baharat ticaretinde iç içe geçmiş ortak bir ekonomik ve kültürel alana sahip olmuştur. Halep atölyelerinden yetişen ustalar, 20. yüzyılın başlarından itibaren bu bilgiyi Gaziantep\'e de taşıdı. Aralık 2024\'te UNESCO\'nun Halep Ghar sabununu insanlık mirası ilan etmesi ve Suriye iç savaşından kaçan ustaların büyük bölümünün Türkiye\'ye ve Gaziantep civarına yerleşmesi, iki şehrin bu ortak mirasını daha görünür kıldı. Diora Kimya\'nın üretim anlayışı da bu uzun tarihin bir halkasıdır.',
      },
      {
        heading: 'Geleneksel Kazan Pişirme: Değişmeyen Yöntem',
        body: 'Diora Kimya\'nın üretim felsefesinin temelinde geleneksel kazan pişirme yöntemi yer alır. Zeytinyağı ve kostik soda karışımı, bakır kazanlarda 72-96 saat boyunca kısık ateşte pişirilir. Bu uzun süre, saponifikasyonun eksiksiz tamamlanmasını ve doğal gliserinin sabunun içinde kalmasını sağlar. Pişirme sonrası sabun hamuru ahşap kalıplara dökülür, 48-72 saat dinlendirilerek elle kesilir. Ardından havalandırmalı raflarda en az 6 ay güneşte olgunlaştırılır. 2024 yılında PLOS One\'da yayımlanan bilimsel çalışma, bu geleneksel yöntemle üretilen doğal sabunların sentetik deterjanlardan 13 kat daha az toksik olduğunu ortaya koydu; bu da sezgisel olarak bilineni artık sayısal olarak da kanıtlamaktadır.',
      },
      {
        heading: '3. Kuşak: Mirasın Aktarımı',
        body: 'Diora Kimya bugün kurucunun torunları tarafından yönetilmektedir. Ancak kuşaklar değişse de yöntem değişmedi. Her yeni nesil, formülü miras olarak aldı; onu optimize etmeye ya da hızlandırmaya çalışmak yerine olduğu gibi koruma kararı verdi. Bu tutum, şirketin temel rekabet avantajıdır: endüstriyel kısayollar yerine sabır. Üçüncü kuşağın yönetimindeki en önemli atılım, bu geleneksel üretim anlayışını yeni nesil tüketiciye ulaştıracak markalar kurmak oldu.',
      },
      {
        heading: 'Loles: Gelenekten Doğan Modern Marka',
        body: 'Diora Kimya\'nın tüketici pazarına yönelik markası Loles, geleneksel zeytinyağlı sabunun çağdaş bir ambalajda sunumudur. Loles, Diora\'nın aynı geleneksel yöntemle ürettiği ürünleri bireysel tüketiciye ulaştıran kanal işlevi görür. Marka adı altında sunulan ürünler, ürün içeriği ve üretim standartları bakımından herhangi bir taviz içermez: SLS yok, paraben yok, yapay koku yok. Sadece zeytinyağı, su ve doğa.',
      },
      {
        heading: '60+ Ülke: Gaziantep\'ten Dünyaya',
        body: 'Bugün Diora Kimya\'nın ürünleri Kanada\'dan Japonya\'ya, Birleşik Krallık\'tan Avustralya\'ya uzanan coğrafyada tüketicilere ulaşmaktadır. 5 farklı marka ve 100\'den fazla ürün kalemiyle faaliyet gösteren şirket, yalnızca zeytinyağlı sabunla sınırlı kalmamış; doğal kişisel bakım kategorisinde önemli bir oyuncu konumuna gelmiştir. Ancak her şeyin başında hâlâ aynı kazan, aynı sabır ve aynı formül yatmaktadır. Bu çıkış yolculuğu, zeytinyağlı sabunun 4800 yıl önce Mezopotamya\'da başlayan küresel yolculuğunun günümüzdeki halkasıdır.',
      },
    ],
    conclusion:
      '1964\'te bir aile atölyesinde yakılan ateş bugün hâlâ yanmaktadır. Halep\'in UNESCO\'ya taşınan mirası, Mezopotamya\'nın kil tabletleri ve modern bilimin 2024\'te yayımladığı raporlar hepsi aynı gerçeğe işaret ediyor: doğal zeytinyağlı sabun, zamanın sınavını geçmiş tek temizlik aracıdır. Diora Kimya\'nın hikayesi, kaliteden taviz vermeyen üretim anlayışının küresel bir mirasa dönüşebileceğini kanıtlar.',
    related: ['gliserin', 'mezopotamya'],
  },
}

export const blogSlugs = Object.keys(blogArticles)
