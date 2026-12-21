import { PrismaClient } from "@prisma/client";

import { hashPassword } from "../lib/auth/password";
import { slugify } from "../lib/types/product";

const prisma = new PrismaClient();

const seedProducts = [
  {
    slug: "giuong-may-1m8",
    name: "Giường Mây 1m8",
    price: "8.900.000đ",
    note: "Gỗ cao su, hộc kéo hai bên",
    image: "/images/san-pham-giuong-may.jpg",
    images: ["/images/san-pham-giuong-may.jpg", "/images/hero-phong-ngu.jpg"],
    category: "Giường ngủ",
    description:
      "Mẫu giường dành cho phòng ngủ cần cảm giác nhẹ, sạch và có thêm chỗ cất chăn ga bên dưới.",
    details: [
      "Phù hợp nệm 1m8 x 2m",
      "Hai hộc kéo âm giúp phòng ngủ gọn hơn",
      "Đầu giường bo mềm, dễ tựa lưng đọc sách",
      "Có thể đổi màu gỗ theo bảng mẫu tại cửa hàng",
    ],
    dimensions: "Dài 205cm, rộng 188cm, cao đầu giường 92cm",
    material: "Gỗ cao su ghép thanh, phủ sơn gốc nước",
    care: "Lau bằng khăn ẩm mềm, tránh đặt sát nguồn nhiệt cao",
  },
  {
    slug: "tu-lua-nep-nha",
    name: "Tủ Lùa Nếp Nhà",
    price: "12.400.000đ",
    note: "Thiết kế kịch trần, bảo hành 3 năm",
    image: "/images/san-pham-tu-lua.jpg",
    images: ["/images/san-pham-tu-lua.jpg", "/images/danh-muc-tu.jpg"],
    category: "Tủ quần áo",
    description:
      "Tủ cánh lùa tiết kiệm lối đi, chia khoang theo thói quen treo đồ và xếp đồ của gia đình.",
    details: [
      "Cánh lùa êm, hợp phòng ngủ có lối đi hẹp",
      "Khoang treo dài cho váy, áo khoác và chăn mỏng",
      "Ngăn kéo phụ kiện có ray giảm chấn",
      "Nhận đo thực tế để làm gần kịch trần",
    ],
    dimensions: "Rộng 220cm, sâu 60cm, cao tùy trần nhà",
    material: "Gỗ công nghiệp chống ẩm, bề mặt laminate mờ",
    care: "Giữ ray sạch bụi, lau khô ngay khi bề mặt bị ướt",
  },
  {
    slug: "bo-ban-an-an-vui",
    name: "Bộ bàn ăn An Vui",
    price: "6.700.000đ",
    note: "Bàn 1m4 cùng 4 ghế bọc vải",
    image: "/images/san-pham-ban-an.jpg",
    images: ["/images/san-pham-ban-an.jpg", "/images/danh-muc-ban-an.jpg"],
    category: "Bàn ghế ăn",
    description:
      "Bộ bàn ăn bốn ghế cho căn hộ trẻ, mặt bàn dễ lau và dáng ghế ôm lưng khi ngồi lâu.",
    details: [
      "Mặt bàn đủ cho 4 người dùng hằng ngày",
      "Ghế bọc vải trung tính, dễ phối với bếp sáng",
      "Chân bàn vát nhẹ để giảm va chạm khi đi lại",
      "Có thể đặt thêm 2 ghế cùng mẫu khi cần",
    ],
    dimensions: "Bàn dài 140cm, rộng 80cm, cao 75cm",
    material: "Mặt gỗ phủ veneer, chân gỗ cao su, ghế bọc vải",
    care: "Dùng lót ly cho đồ nóng, hút bụi phần ghế vải mỗi tuần",
  },
  {
    slug: "ghe-thu-gian-lung-mem",
    name: "Ghế thư giãn Lưng Mềm",
    price: "3.200.000đ",
    note: "Khung gỗ tần bì, vải chống bám bụi",
    image: "/images/san-pham-ghe-thu-gian.jpg",
    images: ["/images/san-pham-ghe-thu-gian.jpg", "/images/khong-gian-can-ho.jpg"],
    category: "Ghế thư giãn",
    description:
      "Ghế đơn cho góc đọc sách, ban công kín hoặc phòng ngủ, có lưng ngả nhẹ và tay vịn vừa tầm.",
    details: [
      "Lưng ghế ngả vừa phải để nghỉ ngơi sau giờ làm",
      "Nệm rời dễ vệ sinh và thay vỏ",
      "Khung gỗ tần bì chắc, vân sáng tự nhiên",
      "Kích thước gọn cho căn hộ nhỏ",
    ],
    dimensions: "Rộng 72cm, sâu 78cm, cao 82cm",
    material: "Gỗ tần bì, nệm mousse đàn hồi, vải chống bám bụi",
    care: "Hút bụi vải định kỳ, xoay nệm ngồi để giữ form đều",
  },
];

const seedCategories = [
  {
    name: "Giường ngủ",
    image: "/images/danh-muc-giuong.jpg",
    tagline: "Khung chắc, hộc kéo gọn",
    description: "Khung chắc, vải êm và ngăn kéo gọn cho phòng ngủ nhỏ.",
  },
  {
    name: "Tủ quần áo",
    image: "/images/danh-muc-tu.jpg",
    tagline: "Cánh lùa, làm kịch trần",
    description: "Tủ cánh lùa, tủ module và giải pháp lưu trữ theo thói quen.",
  },
  {
    name: "Bàn ghế ăn",
    image: "/images/danh-muc-ban-an.jpg",
    tagline: "Mặt bàn dễ lau",
    description: "Mặt bàn dễ lau, ghế ôm lưng và kích thước hợp căn hộ Việt.",
  },
  {
    name: "Sofa phòng khách",
    image: "/images/danh-muc-sofa.jpg",
    tagline: "Nệm êm, màu dễ phối",
    description: "Chất liệu thân thiện, nệm đàn hồi và màu dễ phối với nhà mới.",
  },
  {
    name: "Ghế thư giãn",
    image: "/images/san-pham-ghe-thu-gian.jpg",
    tagline: "Góc đọc sách, ban công",
    description: "Ghế đơn lưng ngả cho góc đọc sách, ban công kín và phòng ngủ.",
  },
  {
    name: "Kệ trang trí",
    image: "/images/danh-muc-ke-trang-tri.jpg",
    tagline: "Kệ gỗ trưng sách và đồ",
    description: "Kệ gỗ mở trưng sách, cây nhỏ và đồ sưu tầm theo mảng tường.",
  },
  {
    name: "Bàn làm việc",
    image: "/images/danh-muc-ban-lam-viec.jpg",
    tagline: "Gọn cho góc làm việc",
    description: "Bàn gọn mặt rộng, đi kèm kệ phụ cho góc làm việc tại nhà.",
  },
  {
    name: "Đồ trang trí",
    image: "/images/danh-muc-do-trang-tri.jpg",
    tagline: "Bình, khung ảnh, điểm nhấn",
    description: "Bình gốm, khung ảnh và điểm nhấn nhỏ giúp phòng có chiều sâu.",
  },
];

async function seedAdminAccount() {
  const count = await prisma.account.count();

  if (count > 0) {
    console.log(`Database already has ${count} accounts. Skipping account seed.`);
    return;
  }

  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_PASSWORD chưa được cấu hình — cần để tạo tài khoản admin ban đầu.");
  }

  await prisma.account.create({
    data: {
      username: "admin",
      passwordHash: await hashPassword(password),
    },
  });

  console.log('Seeded admin account (username: "admin", password from ADMIN_PASSWORD).');
}

async function seedCategoryList() {
  const count = await prisma.category.count();

  if (count > 0) {
    console.log(`Database already has ${count} categories. Skipping category seed.`);
    return;
  }

  for (const [index, category] of seedCategories.entries()) {
    await prisma.category.create({
      data: { ...category, slug: slugify(category.name), position: index + 1 },
    });
  }

  console.log(`Seeded ${seedCategories.length} categories.`);
}

async function main() {
  await seedAdminAccount();
  await seedCategoryList();

  const count = await prisma.product.count();

  if (count > 0) {
    console.log(`Database already has ${count} products. Skipping seed.`);
    return;
  }

  for (const product of seedProducts) {
    await prisma.product.create({
      data: {
        ...product,
        details: JSON.stringify(product.details),
      },
    });
  }

  console.log(`Seeded ${seedProducts.length} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
