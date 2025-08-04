import React from "react";
import Slider from "react-slick";
import {
  NewsletterBg, NewsletterContainer, SliderWrapper, BoxTitle,
  Title, CusIcon, CusBoxIcon, CusDivider, AccentSubTitlte,
  NewsletterCard, NewsletterAvatar, TruncateText, CusLink,
  Prev, Next,
} from "./Newsletter.style";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

type Newsletters = {
  id: number;
  avatar: string;
  link: string;
  text: string;
};

type ArrowProps = {
  onClick?: () => void;
};

const newsletterSlides: Newsletters[] = [
  {
    id: 1,
    avatar: "/images/newsletters-1.jfif",
    link: "#",
    text: "Công ty Miwa Tech vừa đạt được cột mốc quan trọng với việc mở rộng quy mô và phát triển các giải pháp công nghệ tiên tiến...",
  },
  {
    id: 2,
    avatar: "/images/newsletters-2.jfif",
    link: "#",
    text: "Công ty Miwa Tech vừa chính thức giới thiệu nền tảng trí tuệ nhân tạo hỗ trợ tầm soát và chăm sóc sức khỏe từ xa...",
  },
  {
    id: 3,
    avatar: "/images/newsletters-3.webp",
    link: "#",
    text: "Ngày 5/4 vừa qua, Miwa Tech và Bệnh viện Bernard chính thức ký kết thỏa thuận hợp tác chiến lược nhằm phát triển...",
  },
  {
    id: 4,
    avatar: "/images/product-1-tech.jpg",
    link: "#",
    text: "Ngày 5/4 vừa qua, Miwa Tech và Bệnh viện Bernard chính thức ký kết thỏa thuận hợp tác chiến lược nhằm phát triển...",
  },
  {
    id: 5,
    avatar: "/images/product-3-man.jfif",
    link: "#",
    text: "Nhằm mở rộng quy mô hoạt động và nghiên cứu phát triển sản phẩm, Miwa Tech chính thức khai trương trung tâm công nghệ mới...",
  },
  {
    id: 6,
    avatar: "/images/product-1-tech.jpg",
    link: "#",
    text: "Vừa qua, Miwa Tech đã tổ chức hội thảo “Tương lai y tế số” với sự tham gia của hơn 300 chuyên gia y tế...",
  },
];

const PrevArrow = ({ onClick }: ArrowProps) => (
  <Prev onClick={onClick}>
    <ArrowBackIosIcon />
  </Prev>
);

const NextArrow = ({ onClick }: ArrowProps) => (
  <Next onClick={onClick}>
    <ArrowForwardIosIcon />
  </Next>
);

export default function Newsletter() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <NewsletterBg>
      <NewsletterContainer>
        <BoxTitle>
          <CusBoxIcon>
            <CusIcon
              src="/images/newsletter-icon.svg"
              alt="Logo"
              priority={false}
              quality={100}
              width={24}
              height={24}
            />
          </CusBoxIcon>
          <Title variant="h1">
            Những thông tin mới nhất về{" "}
            <AccentSubTitlte>Miwa Tech bạn cần biết</AccentSubTitlte>
          </Title>
          <CusDivider />
        </BoxTitle>

        <SliderWrapper>
          <Slider {...settings}>
            {newsletterSlides.map((slide) => (
              <NewsletterCard key={slide.id}>
                <NewsletterAvatar src={slide.avatar} alt={`avatar-${slide.id}`} />
                <TruncateText>{slide.text}</TruncateText>
                <CusLink href={slide.link}>Xem thêm</CusLink>
              </NewsletterCard>
            ))}
          </Slider>
        </SliderWrapper>
      </NewsletterContainer>
    </NewsletterBg>
  );
}
