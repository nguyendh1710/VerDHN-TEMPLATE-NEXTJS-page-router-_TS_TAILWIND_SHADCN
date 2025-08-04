import React from "react";
import {
  ProductBg,
  ProductContainer,
  BoxTitle,
  Title,
  SubTitle,
  BoxContainer,
  BoxContent,
  AccentSubTitlte,
  CusCard,
  BoxImage,
  CusImage,
  CusDivider,
  CusCardContent,
  TitleContent,
  IntroContent,
  BoxDes,
  CusDes,
  DesText,
  CusIcon,
} from "./Product.style";
interface FieldData {
  field: string;
  introduction: string;
  image: string;
  description: string[];
}
const fieldsData: FieldData[] = [
  {
    field: "CÔNG NGHỆ THÔNG TIN",
    introduction: "Cung cấp các giải pháp công nghệ thông tin toàn diện cho doanh nghiệp  ",
    image: "/images/product-1-tech.jpg",
    description: [
      "Phát triển phần mềm tùy chỉnh",
      "Thiết kế và phát triển ứng dụng web/mobile",
      "Xây dựng website doanh nghiệp",
      "Tư vấn và triển khai giải pháp IT",
    ],
  },
  {
    field: "CƠ KHÍ & TỰ ĐỘNG HÓA",
    introduction: "Thiết kế và triển khai các giải pháp tự động hóa công nghiệp hiện đại",
    image: "/images/product-5-manch.jpg",
    description: [
      "Thiết kế cơ khí chính xác",
      "Giải pháp tự động hóa công nghiệp",
      "Tích hợp robot công nghiệp",
      "Hệ thống điều khiển tự động (PLC, SCADA)",
    ],
  },
  {
    field: "CUNG ỨNG VẬT TƯ",
    introduction: "Đối tác tin cậy cung cấp vật tư, thiết bị cho các khu công nghiệp",
    image: "/images/product-4-sup.jpg",
    description: [
      "Cung cấp vật tư công nghiệp",
      "Phụ tùng thiết bị tự động hóa",
      "Linh kiện điện tử, cơ khí",
      "Thiết bị công nghiệp cho các KCN",
    ],
  },
  {
    field: "DỊCH VỤ BIÊN PHIÊN DỊCH",
    introduction: "Hỗ trợ ngôn ngữ chuyên nghiệp cho doanh nghiệp",
    image: "/images/product-2-tran.jpg",
    description: [
      "Biên dịch tài liệu kỹ thuật và thương mại",
      "Phiên dịch hội nghị, đàm phán",
      "Đào tạo ngôn ngữ doanh nghiệp",
      "Hỗ trợ giao tiếp đa ngôn ngữ (Việt-Nhật-Anh)",
    ],
  },
  {
    field: "TƯ VẤN QUẢN LÝ",
    introduction: "Tư vấn giải pháp quản lý doanh nghiệp, xúc tiến thương mại Nhật-Việt",
    image: "/images/product-3-man.jpg",
    description: [
      "Tư vấn quản lý doanh nghiệp",
      "Tối ưu hóa quy trình sản xuất",
      "Xúc tiến thương mại Nhật-Việt",
      "Nghiên cứu thị trường",
    ],
  },
];

export default function Product() {
  return (
    <ProductBg>
      <ProductContainer>
        {/* Box title */}
        <BoxTitle>
          <Title variant="h6">SẢN PHẨM - DỊCH VỤ CỦA CHÚNG TÔI</Title>
          <SubTitle>
            Các <AccentSubTitlte>sản phẩm - dịch vụ</AccentSubTitlte> mà chúng
            tôi đang cung cấp
          </SubTitle>
        </BoxTitle>
        {/* Box content */}
        <BoxContent>
          {fieldsData.map((fieldItem, index) => (
            <BoxContainer key={index}>
              <CusCard>
                {/* Left: Image */}
                <BoxImage>
                  <CusImage
                    src={fieldItem.image}
                    alt={fieldItem.field}
                    layout="fill"
                    objectFit="cover"
                  />
                </BoxImage>

                {/* Divider */}
                <CusDivider orientation="vertical" flexItem />

                {/* Right: Content */}
                <CusCardContent>
                  <TitleContent variant="h5" gutterBottom>
                    {fieldItem.field}
                  </TitleContent>
                  <IntroContent
                    variant="subtitle1"
                    color="text.secondary"
                    gutterBottom
                  >
                    {fieldItem.introduction}
                  </IntroContent>
                  <BoxDes>
                    {fieldItem.description.map((desc, i) => (
                      <CusDes key={i}>
                        <CusIcon />
                        <DesText variant="body2">{desc}</DesText>
                      </CusDes>
                    ))}
                  </BoxDes>
                </CusCardContent>
              </CusCard>
            </BoxContainer>
          ))}
        </BoxContent>
      </ProductContainer>
    </ProductBg>
  );
}
