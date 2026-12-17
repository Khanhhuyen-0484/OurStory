// Shared catalog, sample chapters, and reader state for Our Story
window.OurStory = (() => {
  const BOOKS = [
    {
      id: 'book-01', title: 'Mùa Mưa Ở Phố Cũ', author: 'Nguyễn Minh Khuê', category: 'Tiểu thuyết',
      pages: 248, year: 2024, score: 4.9, reads: 18400, hot: false,
      cover: '#ece8df', spine: '#cfc9bc', endpaper: '#1f2a2e',
      tags: ['Đô thị', 'Ký ức', 'Chậm rãi'],
      affiliateItems: [
        {
          url: 'https://homimart.vn/7DMczW2oTn',
          name: 'Sữa Tắm Dành Cho Nam Dạng Kem Le Petit Marseillais 4 Trong 1 Gỗ Tuyết Tùng & Dương Xỉ 250ml',
          image: 'https://homimart.vn/products/sua-tam-danh-cho-nam-dang-kem-le-petit-marseillais-4-trong-1-mat-lanh-voi-chiet-xuat-go-tuyet-tung-va-duong-xi-250ml/opengraph-image',
          price: '180.000đ'
        }
      ],
      affiliateUrls: [
        'https://homimart.vn/san-pham/son-duong-moi-mat-ong-hoa-nhai',
        'https://homimart.vn/san-pham/mat-na-ngu-cap-am-phuc-hoi-dem',
        'https://homimart.vn/san-pham/kem-duong-tay-huong-tra-trang'
      ],
      note: 'Những ô cửa sổ sáng đèn trong một khu tập thể cũ, nơi sáu mươi mảnh đời lặng lẽ giao nhau qua từng bức tường mỏng.',
      chapters: [
        { title: 'Chương 1: Tiếng mưa trên mái ngói', body: [
          'Cơn mưa đầu mùa bao giờ cũng đến mà không báo trước. Mới bốn giờ chiều, bầu trời phía sau dãy nhà tập thể B4 đã sẫm lại như một tờ giấy thấm mực loang. Từ ban công tầng ba, An nghe rõ tiếng hạt nước rơi lách tách lên những chậu dương xỉ khô khốc suốt mấy tuần nắng gắt.',
          'Ở khu phố này, người ta không cần đồng hồ để biết mùa đã đổi. Chỉ cần ngửi thấy mùi vôi ẩm bốc lên từ bức tường rêu cũ, và nghe tiếng bà Tư tầng dưới gọi với lên thu quần áo, là biết những buổi tối dài sắp bắt đầu.',
          'An kéo chiếc ghế gỗ sát vào khung cửa sổ. Trên mặt bàn vẫn còn mở dở cuốn sổ ghi chép của ông nội để lại — những dòng chữ nghiêng đều đặn kể về con hẻm này từ bốn mươi năm trước, khi cây bàng đầu ngõ còn chưa cao quá mái nhà.'
        ]},
        { title: 'Chương 2: Ô cửa sáng đèn lúc nửa đêm', body: [
          'Đêm thứ ba của đợt mưa, dãy nhà đối diện chỉ còn duy nhất một ô cửa sổ sáng đèn vàng. Đó là phòng của ông Hào, người thợ sửa đồng hồ già đã nghỉ hưu từ mùa đông năm ngoái.',
          'Thỉnh thoảng, bóng ông in lên tấm rèm vải mỏng, cúi xuống một chiếc bàn nhỏ. An luôn tự hỏi ông đang sửa nốt chiếc đồng hồ nào, hay chỉ đang giữ cho căn phòng khỏi chìm vào thứ im lặng quá dày của những đêm mưa kéo dài.',
          'Sáng hôm sau, khi gặp ông ở chân cầu thang, ông chỉ mỉm cười đưa cho An một gói kẹo gừng ấm nóng: "Mưa thế này, đọc sách phải có chút gì cay cay mới đỡ buồn ngủ."'
        ]},
        { title: 'Chương 3: Những bức tường mỏng', body: [
          'Sống ở khu tập thể cũ nghĩa là bạn sẽ thuộc lòng nhịp sống của cả tầng lầu mà chẳng cần hỏi thăm. Tiếng máy đánh chữ lách cách của chị nhà báo phòng 302, tiếng đàn guitar bập bùng mỗi tối thứ Sáu từ phòng cậu sinh viên mới chuyển đến.',
          'Ban đầu An thấy phiền, nhưng đến mùa mưa năm nay, cô nhận ra chính những âm thanh nhỏ bé ấy khiến căn hộ hai mươi lăm mét vuông của mình không bao giờ thực sự cô đơn.'
        ]}
      ]
    },
    {
      id: 'book-02', title: 'Ghi Chép Dưới Tán Bàng', author: 'Trần Gia Huy', category: 'Tản văn',
      pages: 192, year: 2025, score: 4.7, reads: 12100, hot: true,
      cover: '#d96b38', spine: '#b04f22', endpaper: '#1a1816',
      tags: ['Tuổi trẻ', 'Đời thường', 'Suy niệm'],
      note: 'Những trang viết không chịu thì thầm: ghi chép về tuổi trẻ, sự nổi loạn dịu dàng và lòng can đảm để nói thật.',
      chapters: [
        { title: 'Phần 1: Chiếc lá đỏ đầu tiên', body: [
          'Có những buổi sáng đi ngang qua góc phố quen, ta bỗng dừng lại chỉ vì một chiếc lá bàng chuyển sang màu đỏ đồng nằm nghiêng trên vỉa hè. Không có lý do gì to tát, nhưng khoảnh khắc ấy đủ để nhắc ta rằng một năm nữa lại đang đi qua rất khẽ.',
          'Tuổi hai mươi thường khiến người ta vội vã. Ta sợ mình chậm hơn bạn bè một bước, sợ câu chuyện mình viết ra chưa đủ hay, sợ những lựa chọn của mình chưa đủ rực rỡ.'
        ]},
        { title: 'Phần 2: Nói thật với chính mình', body: [
          'Lòng can đảm đôi khi không nằm ở những tuyên ngôn lớn lao. Nó nằm ở việc dám gấp lại một cuốn sách mình không còn thích, dám rời khỏi một cuộc trò chuyện khiến lòng mình cạn kiệt, và dám ngồi xuống viết ra điều mình thực sự nghĩ.',
          'Dưới tán bàng chiều thu, nắng lọc qua kẽ lá thành những đồng xu sáng lấp lánh trên trang giấy trắng.'
        ]},
        { title: 'Phần 3: Đi chậm lại một nhịp', body: [
          'Nếu có một điều đáng để học đi học lại suốt đời, đó là cách đi chậm mà không thấy áy náy. Mọi điều tốt đẹp — từ một ấm trà ngon đến một câu văn đọng lại lâu — đều cần thời gian để thấm.'
        ]}
      ]
    },
    {
      id: 'book-03', title: 'Những Dấu Chân Trên Cát Ướt', author: 'Lê Thảo Vy', category: 'Thơ ca',
      pages: 168, year: 2024, score: 4.8, reads: 9800, hot: false,
      cover: '#efe6d4', spine: '#2c4a6e', endpaper: '#d96b38',
      tags: ['Thơ tự do', 'Biển', 'Chia ly'],
      note: 'Tập thơ về những dấu vết nhỏ bé còn sót lại sau mỗi cuộc chia ly — ngắn gọn, sắc nét và ám ảnh.',
      chapters: [
        { title: 'Bài 1: Thuyền giấy', body: [
          'Ta gấp một con thuyền bằng trang nhật ký cũ / thả xuống mép nước nơi sóng vừa rút đi / con thuyền không hỏi bờ bên kia ở đâu / chỉ mang theo mùi mực còn hơi ấm.',
          'Những dấu chân trên cát ướt / chỉ giữ được hình hài trong một nhịp triều lên / nhưng người đi ngang bãi biển chiều ấy / vẫn nhớ mãi tiếng gió thổi qua vai áo.'
        ]},
        { title: 'Bài 2: Khoảng lặng của muối', body: [
          'Biển không bao giờ giữ lại điều gì quá lâu / trừ vị mặn lắng trên đầu ngón tay / và ánh đèn hải đăng chớp tắt đều đặn / như một lời hứa chưa từng nói thành câu.'
        ]},
        { title: 'Bài 3: Mùa gió chướng', body: [
          'Khi gió đổi chiều, cát bay qua bậc cửa / ta học cách cất những cái tên vào ngăn kéo gỗ / không phải để quên / mà để mỗi lần mở ra, mọi thứ vẫn nguyên vẹn như ngày đầu.'
        ]}
      ]
    },
    {
      id: 'book-04', title: 'Khu Vườn Sau Giấc Ngủ', author: 'Phạm An Nhiên', category: 'Thơ ca',
      pages: 204, year: 2023, score: 4.9, reads: 15600, hot: false,
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      tags: ['Thiên nhiên', 'Tĩnh lặng', 'Trăng'],
      note: 'Hành trình đi tìm căn tính qua mười hai mùa đi qua những thành phố xa lạ, viết bằng giọng thơ trầm lắng.',
      chapters: [
        { title: 'Khúc 1: Cánh cổng khép hờ', body: [
          'Sau mỗi giấc ngủ dài có một khu vườn / cánh cổng sắt phủ đầy dây thường xuân / trăng lưỡi liềm treo thấp ngang vai / soi rõ lối mòn chưa ai đặt chân tới.',
          'Ở đó, những câu hỏi ban ngày tự động hạ giọng / lá cây biết lắng nghe / và bóng tối cũng dịu dàng như một tấm chăn mỏng.'
        ]},
        { title: 'Khúc 2: Mười hai mùa đi qua', body: [
          'Ta từng đi qua những nhà ga không nhớ nổi tên / mang theo một vali nhỏ và vài câu thơ dang dở / để rồi nhận ra nơi mình tìm kiếm / hóa ra luôn nằm sau một nhịp thở yên.'
        ]},
        { title: 'Khúc 3: Sương sớm', body: [
          'Bình minh gõ nhẹ lên mặt kính / khu vườn thu mình vào một giọt sương trên lá / đủ trong để soi thấy cả bầu trời.'
        ]}
      ]
    },
    {
      id: 'book-05', title: 'Người Đưa Thư Cuối Cùng', author: 'Vũ Hải Đăng', category: 'Truyện ngắn',
      pages: 184, year: 2025, score: 4.6, reads: 11200, hot: false,
      cover: '#c9bede', spine: '#a394c4', endpaper: '#f2d06b',
      tags: ['Hoài niệm', 'Thư tay', 'Nhân văn'],
      note: 'Mười bốn truyện ngắn về những khoảnh khắc tưởng chừng vụn vặt nhưng làm thay đổi cả một đời người.',
      chapters: [
        { title: 'Truyện 1: Chiếc túi da màu mật ong', body: [
          'Ở thị trấn sương mù này, gần như chẳng còn ai viết thư tay nữa. Thế nhưng mỗi sáng thứ Hai, ông Lâm vẫn dắt chiếc xe đạp cũ ra khỏi bưu điện, trên ghi-đông treo chiếc túi da đã sờn góc.',
          'Trong túi chỉ có bảy phong thư, nhưng ông bảo chỉ cần còn một người chờ tin bằng giấy, ông sẽ còn đạp xe qua hết con dốc thông này.'
        ]},
        { title: 'Truyện 2: Phong thư không địa chỉ', body: [
          'Một buổi chiều tháng Mười Một, ông nhặt được một phong thư không ghi tên người nhận, chỉ có dòng chữ nhỏ ở góc: "Gửi người từng ngồi ghế đá số 4". Ông đặt nó vào ngăn trong cùng của chiếc túi.'
        ]},
        { title: 'Truyện 3: Chuyến xe cuối năm', body: [
          'Ngày cuối cùng của năm, người phụ nữ ở căn nhà cuối dốc mở cửa đón bức thư từ phương xa. Bà cầm phong bì trên tay rất lâu, như thể đang cầm lại cả một mùa xuân đã cũ.'
        ]}
      ]
    },
    {
      id: 'book-06', title: 'Chuyến Tàu Lúc Ba Giờ Sáng', author: 'Đặng Thu Hà', category: 'Truyện ngắn',
      pages: 228, year: 2024, score: 4.8, reads: 16900, hot: true,
      cover: '#1e3f73', spine: '#142c52', endpaper: '#f4f1ea',
      tags: ['Đêm khuya', 'Hành trình', 'Gặp gỡ'],
      note: 'Vì sao có những bức thư đọc lên thấy lạnh và có những dòng chữ luôn ấm áp? Tuyển tập truyện ngắn theo bốn mùa.',
      chapters: [
        { title: 'Toa số 4: Ánh đèn vàng', body: [
          'Ba giờ sáng, chuyến tàu Thống Nhất lướt qua một thị trấn nhỏ đang ngủ say. Trong toa ghế mềm, hầu hết hành khách đã kéo rèm ngủ, chỉ còn hai người ngồi đối diện nhau bên khung cửa kính phản chiếu ánh đèn vàng.',
          'Tiếng bánh sắt gõ đều đặn lên đường ray tạo thành một nhịp điệu kỳ lạ — đủ ồn để che đi sự ngại ngùng, nhưng đủ yên để hai người xa lạ bắt đầu kể cho nhau nghe một chuyện chưa từng kể với ai.'
        ]},
        { title: 'Toa số 4: Ga dừng mười phút', body: [
          'Tàu dừng ở một sân ga nhỏ ngập sương. Người bán hàng đêm đẩy chiếc xe có ánh đèn dầu đi ngang qua cửa sổ, mùi bắp luộc nóng hổi lan vào khoang tàu mát lạnh.'
        ]},
        { title: 'Toa số 4: Khi trời hửng sáng', body: [
          'Đến khi chân trời phía đông ửng lên một vệt hồng nhạt, người ngồi đối diện thu dọn túi xách chuẩn bị xuống ga. Họ không xin số điện thoại của nhau, chỉ gật đầu chào như hai trang sách vừa khép lại đúng lúc.'
        ]}
      ]
    },
    {
      id: 'book-07', title: 'Một Tách Trà Cho Ngày Chậm', author: 'Hoàng Bảo Ngọc', category: 'Tản văn',
      pages: 160, year: 2024, score: 4.5, reads: 8400, hot: false,
      cover: '#c84b31', spine: '#9c3520', endpaper: '#181614',
      tags: ['Sống chậm', 'Trà', 'Bình yên'],
      note: 'Mỗi trang một suy niệm nhỏ bỏ túi, dành cho những buổi sáng chậm rãi bên tách cà phê và cuốn sổ tay.',
      chapters: [
        { title: 'Mục 1: Nước sôi và sự kiên nhẫn', body: [
          'Pha một ấm trà nhài không mất quá năm phút, nhưng năm phút ấy lại là khoảng thời gian hiếm hoi trong ngày ta không nhìn vào màn hình điện thoại.',
          'Khi làn khói mỏng bay lên từ miệng chén gốm, mọi deadline và tin nhắn chưa trả lời dường như tự động lùi lại sau cánh cửa.'
        ]},
        { title: 'Mục 2: Cuốn sổ tay mở sẵn', body: [
          'Tôi thích giữ một cuốn sổ nhỏ ngay cạnh ấm trà. Không nhất thiết phải viết điều gì sâu sắc — đôi khi chỉ là ba dòng ghi lại màu mây sáng nay hoặc một câu nói tình cờ nghe được ngoài chợ.'
        ]},
        { title: 'Mục 3: Kết thúc một ngày nhẹ nhõm', body: [
          'Một ngày tốt đẹp không phải là ngày làm xong hết mọi việc, mà là ngày ta vẫn giữ được một khoảng trống nhỏ trong lòng để thở.'
        ]}
      ]
    },
    {
      id: 'book-08', title: 'Căn Phòng Có Hai Cửa Sổ', author: 'Bùi Khánh Linh', category: 'Tiểu thuyết',
      pages: 276, year: 2023, score: 4.7, reads: 13500, hot: false,
      cover: '#c2beb6', spine: '#96928a', endpaper: '#1a1a1a',
      tags: ['Tâm lý', 'Tối giản', 'Tình cảm'],
      note: 'Một cuốn tiểu thuyết tiết chế đến tối giản, nơi những khoảng lặng giữa hai nhân vật kể nhiều hơn cả lời thoại.',
      chapters: [
        { title: 'Chương 1: Cửa sổ hướng Đông', body: [
          'Căn phòng thuê ở tầng bốn có hai khung cửa sổ lớn: một khung nhìn ra khoảng sân trồng cây sứ trắng, khung kia hướng về phía con sông nhỏ uốn lượn sau dãy nhà mái tôn.',
          'Minh chọn kê bàn làm việc sát cửa sổ hướng Đông, nơi nắng sớm luôn đến đúng sáu giờ rưỡi và vẽ lên sàn gạch bông những ô vuông sáng rõ.'
        ]},
        { title: 'Chương 2: Tấm rèm trắng', body: [
          'Mỗi buổi chiều gió lên, hai tấm rèm vải lanh lại phồng lên như cánh buồm nhỏ. Không ai nói gì, nhưng cả hai đều biết mùa hè đang đi đến những ngày cuối cùng.'
        ]},
        { title: 'Chương 3: Khoảng lặng ở giữa', body: [
          'Sau này nghĩ lại, Minh nhận ra những điều quan trọng nhất họ từng trao cho nhau đều nằm ở những phút im lặng khi cùng ngồi nhìn mưa rơi ngoài hai khung cửa ấy.'
        ]}
      ]
    },
    {
      id: 'book-09', title: 'Sắc Hoa Giấy Tháng Tư', author: 'Đỗ Mai Phương', category: 'Tản văn',
      pages: 188, year: 2025, score: 4.6, reads: 10300, hot: false,
      cover: '#d95b7a', spine: '#ad3f5b', endpaper: '#f7e396',
      tags: ['Mùa hạ', 'Ký ức', 'Màu sắc'],
      note: 'Ghi chép về màu sắc của ký ức: từ ánh đèn vàng cuối thu đến sắc xanh của những chuyến tàu đêm.',
      chapters: [
        { title: 'Trang 1: Giàn hoa trên ban công trắng', body: [
          'Tháng Tư về không cần lịch, chỉ cần ngẩng lên thấy giàn hoa giấy đầu ngõ bừng lên một màu hồng xác pháo trên nền tường vôi trắng.',
          'Gió chiều thổi nhẹ là những cánh hoa mỏng như giấy lụa lại xoay tròn rồi đáp xuống bậc thềm, nhẹ đến mức chẳng gây ra một tiếng động nào.'
        ]},
        { title: 'Trang 2: Bảng màu của một mùa hè', body: [
          'Mỗi ký ức trong đầu ta dường như đều có một mã màu riêng. Mùa hè năm mười tám tuổi có màu vàng nhạt của nắng trưa và màu xanh thẫm của hàng me trước cổng trường.'
        ]},
        { title: 'Trang 3: Gửi lại tháng Tư', body: [
          'Ta ép một cánh hoa giấy vào giữa trang sách đang đọc dở, để nhiều năm sau mở ra, vẫn thấy một góc nắng tháng Tư còn nằm yên ở đó.'
        ]}
      ]
    },
    {
      id: 'book-10', title: 'Bản Thảo Chưa Gửi', author: 'Ngô Quang Minh', category: 'Truyện ngắn',
      pages: 220, year: 2025, score: 4.8, reads: 14700, hot: true,
      cover: '#1a1a1c', spine: '#0a0a0c', endpaper: '#e8d595',
      tags: ['Viết lách', 'Bí mật', 'Đêm'],
      note: 'Những lá thư viết trên tàu hỏa, sân bay và bến phà — tập truyện ngắn về những người luôn ở giữa hai điểm đến.',
      chapters: [
        { title: 'Bản thảo I: Dưới ánh đèn bàn', body: [
          'Hai giờ sáng, ngọn đèn bàn hắt xuống mặt bàn gỗ một vùng sáng tròn nhỏ. Chiếc bút máy đặt ngang tờ giấy kem đã viết kín hai mặt, nhưng vẫn chưa có dòng kết.',
          'Có những câu chuyện ta viết ra không phải để in thành sách, mà chỉ để đặt xuống một gánh nặng đã mang theo quá lâu.'
        ]},
        { title: 'Bản thảo II: Phòng chờ sân bay', body: [
          'Chuyến bay bị hoãn ba tiếng. Anh mở cuốn sổ tay ở hàng ghế sát cửa kính nhìn ra đường băng ướt mưa, và bắt đầu viết tiếp đoạn kết đã bỏ dở suốt hai năm.'
        ]},
        { title: 'Bản thảo III: Phong bì dán kín', body: [
          'Cuối cùng anh cũng gấp tờ giấy lại. Không gửi đi ngay, nhưng lần đầu tiên sau rất lâu, anh cảm thấy lòng mình nhẹ tênh.'
        ]}
      ]
    },
    {
      id: 'book-11', title: 'Trang Giấy Thật Lòng', author: 'Phan Ngọc Ánh', category: 'Tiểu thuyết',
      pages: 264, year: 2022, score: 4.9, reads: 19200, hot: true,
      cover: '#f4efe6', spine: '#d6cfc0', endpaper: '#b83b2a',
      tags: ['Biên tập', 'Sách', 'Nghề viết'],
      note: 'Câu chuyện về một người biên tập già và bản thảo cuối cùng trong đời ông — chân thành, không màu mè.',
      chapters: [
        { title: 'Chương 1: Dải ruy-băng đỏ', body: [
          'Suốt bốn mươi năm làm biên tập ở nhà xuất bản cũ, ông Phong có một thói quen không đổi: luôn đặt một dải ruy-băng lụa màu đỏ thẫm vào đúng trang giấy khiến tim ông khẽ chững lại.',
          'Bản thảo đặt trên bàn ông sáng nay không có tên tác giả, chỉ có một bìa giấy kraft buộc dây gai giản dị.'
        ]},
        { title: 'Chương 2: Sự chân thành của chữ', body: [
          'Ông đọc chậm rãi từng trang, không cầm bút đỏ sửa lỗi như thường lệ. Có những câu văn còn hơi vụng về, nhưng lại mang thứ ánh sáng chân thật mà không kỹ thuật nào bắt chước được.'
        ]},
        { title: 'Chương 3: Cuốn sách cuối cùng', body: [
          'Khi gấp tập bản thảo lại, trời ngoài cửa sổ đã ngả chiều. Ông biết mình vừa tìm thấy cuốn sách cuối cùng xứng đáng để khép lại bốn mươi năm làm nghề.'
        ]}
      ]
    },
    {
      id: 'book-12', title: 'Giữa Muôn Vàn Thanh Âm', author: 'Tô Đức Anh', category: 'Thơ ca',
      pages: 196, year: 2024, score: 4.7, reads: 9100, hot: false,
      cover: '#e8c547', spine: '#c4a22d', endpaper: '#1a1a1a',
      tags: ['Âm thanh', 'Thành phố', 'Hiện đại'],
      note: 'Giữa một thế giới quá nhiều tạp âm, tập thơ tìm cách giữ lại những thanh âm trong trẻo nhất của đời sống.',
      chapters: [
        { title: 'Đoản khúc 1: Tiếng chim trên dây điện', body: [
          'Giữa tiếng còi xe và nhịp bước vội vã buổi sáng / vẫn có một con chim nhỏ đậu trên đường dây ngang trời / hót lên ba nốt trong veo / rồi bay đi trước khi ai kịp ngẩng đầu.'
        ]},
        { title: 'Đoản khúc 2: Vòng sóng đồng tâm', body: [
          'Mỗi lời tử tế thả xuống đời sống / như một giọt nước rơi vào mặt hồ tĩnh / lan ra những vòng tròn rất khẽ / nhưng đi xa hơn ta tưởng rất nhiều.'
        ]},
        { title: 'Đoản khúc 3: Lắng nghe', body: [
          'Đôi khi im lặng không phải là vắng mặt âm thanh / mà là lúc ta đủ tĩnh để nghe thấy tiếng lòng mình đang nói.'
        ]}
      ]
    }
  ];

  const PRODUCTS = [
    {
      id: 'prod-homi-1',
      name: 'Sữa Tắm Dành Cho Nam Dạng Kem Le Petit Marseillais 4 Trong 1 Gỗ Tuyết Tùng & Dương Xỉ 250ml',
      brand: 'HomiMart',
      price: '180.000đ',
      commission: '15%',
      badge: 'Gợi ý từ HomiMart',
      image: 'https://homimart.vn/products/sua-tam-danh-cho-nam-dang-kem-le-petit-marseillais-4-trong-1-mat-lanh-voi-chiet-xuat-go-tuyet-tung-va-duong-xi-250ml/opengraph-image',
      color: '#d8e2dc',
      accent: '#3d6b59',
      url: 'https://homimart.vn/7DMczW2oTn'
    }
  ];

  function parseNameFromUrl(url) {
    try {
      const u = new URL(url);
      const seg = u.pathname.split('/').filter(Boolean).pop() || '';
      const clean = seg.replace(/\.(html|htm)$/i, '').replace(/[-_]+/g, ' ').trim();
      return clean ? clean.replace(/\b\w/g, c => c.toUpperCase()) : 'Sản phẩm từ HomiMart';
    } catch {
      return 'Sản phẩm từ HomiMart';
    }
  }

  function getProductsForBook(book) {
    if (Array.isArray(book?.affiliateItems) && book.affiliateItems.length) {
      const fromItems = book.affiliateItems.map((it, idx) => ({
        id: 'item-' + idx,
        name: it.name || parseNameFromUrl(it.url),
        brand: 'HomiMart',
        price: it.price || 'Xem giá ưu đãi',
        badge: 'Gợi ý từ tác giả',
        image: it.image || '',
        color: book.cover || '#e8d5b7',
        accent: book.spine || '#b87d3b',
        url: it.url,
        isCustom: true
      }));
      const extraUrls = Array.isArray(book?.affiliateUrls) ? book.affiliateUrls : [];
      const fromUrls = extraUrls.map((url, idx) => ({
        id: 'custom-' + idx,
        name: parseNameFromUrl(url),
        brand: 'HomiMart',
        price: 'Xem giá ưu đãi',
        badge: 'Gợi ý từ tác giả',
        color: book.cover || '#e8d5b7',
        accent: book.spine || '#b87d3b',
        url,
        isCustom: true
      }));
      return [...fromItems, ...fromUrls];
    }
    const urls = Array.isArray(book?.affiliateUrls) && book.affiliateUrls.length
      ? book.affiliateUrls
      : (book?.affiliateUrl ? [book.affiliateUrl] : []);
    if (urls.length) {
      return urls.map((url, idx) => ({
        id: 'custom-' + idx,
        name: parseNameFromUrl(url),
        brand: 'HomiMart',
        price: 'Xem giá ưu đãi',
        badge: 'Gợi ý từ tác giả',
        color: book.cover || '#e8d5b7',
        accent: book.spine || '#b87d3b',
        url,
        isCustom: true
      }));
    }
    const idx = Math.abs((book?.id || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % PRODUCTS.length;
    return [PRODUCTS[idx]];
  }

  function getProductForBook(book) {
    return getProductsForBook(book)[0];
  }

  function getAffiliateUrl(product, book) {
    if (product.isCustom) return product.url;
    const ref = encodeURIComponent(book?.author || 'ourstory');
    const bid = encodeURIComponent(book?.id || 'home');
    return `${product.url}?utm_source=ourstory&ref=${ref}&book=${bid}`;
  }

  const SHELF_KEY = 'ourstory_shelf';
  const PROG_KEY = 'ourstory_progress';
  const COMMENTS_KEY = 'ourstory_comments';
  const PREFS_KEY = 'ourstory_reader_prefs';
  const USER_BOOKS_KEY = 'ourstory_user_books';
  const DRAFTS_KEY = 'ourstory_drafts';
  const LIKES_KEY = 'ourstory_likes';
  const FOLLOWS_KEY = 'ourstory_follows';
  const AFF_CLICKS_KEY = 'ourstory_aff_clicks';

  function getLikes() {
    try { return JSON.parse(localStorage.getItem(LIKES_KEY) || '{}'); } catch { return {}; }
  }
  function isChapterLiked(bookId, chIdx) {
    return !!getLikes()[`${bookId}_${chIdx}`];
  }
  function toggleChapterLike(bookId, chIdx) {
    const all = getLikes();
    const k = `${bookId}_${chIdx}`;
    const liked = !all[k];
    if (liked) all[k] = true; else delete all[k];
    localStorage.setItem(LIKES_KEY, JSON.stringify(all));
    return liked;
  }
  function getChapterLikeCount(bookId, chIdx) {
    const base = 18 + (Math.abs((bookId + chIdx).split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % 95);
    return base + (isChapterLiked(bookId, chIdx) ? 1 : 0);
  }

  function getFollows() {
    try { return new Set(JSON.parse(localStorage.getItem(FOLLOWS_KEY) || '[]')); } catch { return new Set(); }
  }
  function isFollowing(author) {
    return getFollows().has(author);
  }
  function toggleFollow(author) {
    const s = getFollows();
    const following = !s.has(author);
    if (following) s.add(author); else s.delete(author);
    localStorage.setItem(FOLLOWS_KEY, JSON.stringify([...s]));
    return following;
  }

  function getAffClicksAll() {
    try { return JSON.parse(localStorage.getItem(AFF_CLICKS_KEY) || '{}'); } catch { return {}; }
  }
  function recordAffClick(bookId) {
    const all = getAffClicksAll();
    all[bookId] = (all[bookId] || 0) + 1;
    localStorage.setItem(AFF_CLICKS_KEY, JSON.stringify(all));
    return all[bookId];
  }
  function getAffClicks(bookId) {
    return getAffClicksAll()[bookId] || 0;
  }

  function getUserBooks() {
    try { return JSON.parse(localStorage.getItem(USER_BOOKS_KEY) || '[]'); }
    catch { return []; }
  }
  function saveUserBook(book) {
    const list = getUserBooks();
    const idx = list.findIndex(b => b.id === book.id);
    if (idx >= 0) list[idx] = book;
    else list.unshift(book);
    localStorage.setItem(USER_BOOKS_KEY, JSON.stringify(list));
    return book;
  }
  function deleteUserBook(id) {
    const list = getUserBooks().filter(b => b.id !== id);
    localStorage.setItem(USER_BOOKS_KEY, JSON.stringify(list));
  }
  function getDraft() {
    try { return JSON.parse(localStorage.getItem(DRAFTS_KEY) || 'null'); }
    catch { return null; }
  }
  function saveDraft(draft) {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(draft));
  }
  function clearDraft() {
    localStorage.removeItem(DRAFTS_KEY);
  }
  function getAllBooks() {
    return [...getUserBooks(), ...BOOKS];
  }
  function getCoverSrc(book) {
    return book.coverDataUrl || `covers/${book.id}.jpg`;
  }

  function getShelf() {
    try { return new Set(JSON.parse(localStorage.getItem(SHELF_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function saveShelf(set) {
    localStorage.setItem(SHELF_KEY, JSON.stringify([...set]));
  }
  function toggleShelf(id) {
    const s = getShelf();
    const added = !s.has(id);
    if (added) s.add(id); else s.delete(id);
    saveShelf(s);
    return { added, count: s.size };
  }

  function getProgressAll() {
    try { return JSON.parse(localStorage.getItem(PROG_KEY) || '{}'); }
    catch { return {}; }
  }
  function getProgress(id) {
    return getProgressAll()[id] || null;
  }
  function setProgress(id, chIdx) {
    const all = getProgressAll();
    const book = BOOKS.find(b => b.id === id);
    const total = book ? book.chapters.length : 1;
    all[id] = { chIdx, total, updatedAt: Date.now() };
    localStorage.setItem(PROG_KEY, JSON.stringify(all));
  }

  function getComments(id) {
    try {
      const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
      return all[id] || [
        { name: 'Minh Thư', rating: 5, text: 'Giọng văn nhẹ nhàng, đọc buổi tối rất cuốn và dễ chịu.', date: '2 ngày trước' },
        { name: 'Hoàng Nam', rating: 5, text: 'Rất thích cách tác giả tả những chi tiết đời thường nhỏ bé.', date: '5 ngày trước' }
      ];
    } catch { return []; }
  }
  function addComment(id, name, rating, text) {
    const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
    const list = getComments(id);
    list.unshift({ name: name || 'Độc giả ẩn danh', rating, text, date: 'Vừa xong' });
    all[id] = list;
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(all));
    return list;
  }

  function getPrefs() {
    try {
      return Object.assign({ theme: 'paper', size: 18, font: 'serif' }, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'));
    } catch { return { theme: 'paper', size: 18, font: 'serif' }; }
  }
  function savePrefs(p) {
    localStorage.setItem(PREFS_KEY, JSON.stringify(p));
  }

  function getBook(id) {
    return getAllBooks().find(b => b.id === id) || BOOKS[0];
  }

  return {
    get BOOKS() { return getAllBooks(); },
    PRODUCTS, getProductForBook, getProductsForBook, getAffiliateUrl,
    getBook, getCoverSrc,
    getUserBooks, saveUserBook, deleteUserBook,
    getDraft, saveDraft, clearDraft,
    getShelf, saveShelf, toggleShelf,
    getProgressAll, getProgress, setProgress,
    getComments, addComment,
    getPrefs, savePrefs,
    isChapterLiked, toggleChapterLike, getChapterLikeCount,
    getFollows, isFollowing, toggleFollow,
    recordAffClick, getAffClicks, getAffClicksAll
  };
})();
