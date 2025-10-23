import { FaStar, FaStarHalfStroke, FaRegStar } from "react-icons/fa6";
import "./daraz.css";

const productsData = [
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/64f57760e8bc75a24582890388609580.jpg_200x200q80.jpg_.avif",
    productName: "Soft Bullet Toy Manual Lunch Gun Children Outdoor Shooting..",
    productPrice: "RS.1299",
    discount: "-44%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 42,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/91c4daf8379264a41356357c6d923d41.jpg_400x400q80.jpg_.avif",
    productName: "Orignal P47 Wireless Headset Bluetooth...",
    productPrice: "RS.749",
    discount: "-75%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 513,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/38e37d96c5babe9c2cf5b53d559eaccd.jpg_400x400q80.jpg_.avif",
    productName: "Toothpaste Dispenser With Tooth Brush Holder...",
    productPrice: "RS.349",
    discount: "-42%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 242,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/f0631055667c26ebaf56c568707041d9.jpg_400x400q80.jpg_.avif",
    productName: "Harry potter summer gym wear tracksuit Tshirt+sho...",
    productPrice: "RS.899",
    discount: "-24%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 24,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/1d2bc4546d74028cb745f1b2f8cc8a37.jpg_400x400q80.jpg_.avif",
    productName: "Washing Machine Cleaning Cube Tablet Deep Clean...",
    productPrice: "RS.199",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 321,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/86453d3de6b8565432c2ff22a2a254f5.png_400x400q80.png_.avif",
    productName: "Pack Of 3 Amazing Necklace Deal For Men...",
    productPrice: "RS.88",
    discount: "-71%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 100,
  },

  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/177464172f442f1da4bc038a374e7ad9.jpg_400x400q80.jpg_.avif",
    productName: "Pack of 2 perfume Rich luxurious fragrance Edu...",
    productPrice: "RS.520",
    discount: "",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 654,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/b2a3b62676ebac6788a682d4bffadafd.jpg_400x400q80.jpg_.avif",
    productName: "10 Lac Rupees Saving Box 1,000,000 PKR Wooden...",
    productPrice: "RS.244",
    discount: "-70%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 111,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/3505df0e5d9fad9e1ce0eee9286369fb.png_400x400q80.png_.avif",
    productName: "Cieling Fan Covers Dustproof Fan Cover Wit...",
    productPrice: "RS.74",
    discount: "-1%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 565,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/e7cdb5467937a317aed2275b0f101e89.jpg_400x400q80.jpg_.avif",
    productName: "Mister Traders Brand Acrylic Golden Umrah...",
    productPrice: "RS.241",
    discount: "-70%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 2452,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/194f537ed56f22fd28b16d0bb603d77b.jpg_400x400q80.jpg_.avif",
    productName: "Mini Slim Smart Card Holder - Slim Smart Wall...",
    productPrice: "RS.145",
    discount: "-27%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 976,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/6c900123f2319871d800f4de3bccb86c.jpg_400x400q80.jpg_.avif",

    productName: "Original Men Ring Matte Black Titanium Stainless...",
    productPrice: "RS.82",
    discount: "-45%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 159,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/e81b1afa699d83cf7adc843aea12d4bc.jpg_400x400q80.jpg_.avif",

    productName: "Best Leather Wallet For Men Stylish Leather Purs...",
    productPrice: "RS.549",
    discount: "-71%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 5010,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/dd85d6680c9830ecababc0e53031c7cc.png_400x400q80.png_.avif",

    productName: "Girls (7-14) & Women (S-XL) Soft Cotton Jersey...",
    productPrice: "RS.799",
    discount: "-60%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 120,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/8ebb49c32f8002d944b6ea5c9c0408a4.jpg_400x400q80.jpg_.avif",

    productName: "2 in 1 Electric Hair Straightner Curler...",
    productPrice: "RS.895",
    discount: "-36%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 699,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/63dda1a2861dcc81a31d23e80da70272.jpg_400x400q80.jpg_.avif",

    productName: "Newstyle Leaf Shape Soap Box Drain Soap...",
    productPrice: "RS.139",
    discount: "",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 999,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/b00e39db932875896cba278e424d9c2f.png_400x400q80.png_.avif",

    productName: "Moon Touch Lip & Chick Tint - 20ml - Natural...",
    productPrice: "RS.549",
    discount: "-45%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 344,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/Sb672f941a4e04cfdb8aea3fb11dbc762I.jpg_400x400q80.jpg_.avif",

    productName: "Phone Silicone Suction Cup Holder...",
    productPrice: "RS.135",
    discount: "-46%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 393,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/6fd1f038dd6c2b13b523d45468584964.png_200x200q80.avif",
    productName: "Logitech G703 Wireless Gaming Mouse",
    productPrice: "RS.2999",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 150,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/2eefbe114f6373deecf7bb1a7c55e3c4.jpg_400x400q80.jpg_.avif",
    productName: "2 in 1 Rechargeable Women's Face Hair Remover ",
    productPrice: "RS.1499",
    discount: "-30%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 89,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/f671bb7742656d834e7b657ee5d475e4.png_400x400q80.png_.avif",
    productName: "Handbags For Girls Hand Bags - Shoulder Bag with long belt",
    productPrice: "RS.2999",
    discount: "-25%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 234,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/b3af1348df2133ea3236b7c61b485b3f.jpg_200x200q80.jpg_.avif",
    productName: "T9 Vintage Hair Trimmer For Men T9 Rechargeable",
    productPrice: "RS.1299",
    discount: "-40%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 567,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/S13d055b5de6e42a98552a256edcfd91df.jpg_200x200q80.jpg_.avif",
    productName: "Dancing Cactus Talking Toy Kids...",
    productPrice: "RS.999",
    discount: "-35%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 1234,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/dd03832b3d99f337cd141b72142b1fe2.png_400x400q80.png_.avif",
    productName: "Air buds/ Bluetooth Earphones Headphones...",
    productPrice: "RS.899",
    discount: "-15%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 78,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/Sebd1febd066c4338bbc8bf36b9b768490.jpg_400x400q80.jpg_.avif",
    productName: "Catch 22 Perfume For Men | Our #1 Best Seller..",
    productPrice: "RS.1899",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 456,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/3ed3fae4b8103c1d997b118385830aa4.jpg_200x200q80.jpg_.avif",
    productName: "26cm Ring Light With Mobile Holder With 7Feet..",
    productPrice: "RS.1349",
    discount: "-30%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </span>
    ),
    Comments: 321,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/S7a60fd0641684131b132bcf03c059708S.jpg_200x200q80.jpg_.avif",
    productName: "Aura arabic watch for boys best luxury watch black watch.",
    productPrice: "RS.1599",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 654,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/4d092dcafcb2036e0202d2dde0d2c634.jpg_200x200q80.avif",
    productName: "20000mAh Power Bank Fast Charging",
    productPrice: "RS.2350",
    discount: "-25%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 987,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/12520551370781ddc9143f58c2ae9704.jpg_400x400q80.jpg_.avif",
    productName: "Electric Hand Held Milk Coffee Beater..",
    productPrice: "RS.299",
    discount: "-10%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </span>
    ),
    Comments: 543,
  },
  {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/6590416381c5ad556475c559eb24de76.jpg_200x200q75.avif",
    productName: "Labubu Doll Blind Box V3 - 7inches / 17cm Original Size ",
    productPrice: "RS.999",
    discount: "-40%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 876,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/S2dd92dd1db7b46c1bd75950f6ccedd28z.jpg_200x200q80.jpg_.avif",
    productName: "M10 and i12 TWS Wireless Bluetooth Earbuds V5.0 ",
    productPrice: "RS.1199",
    discount: "-20%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 1296,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/69a8d5b59ddf2af8dc5edb505446be30.jpg_200x200q80.jpg_.avif",
    productName: "White & black markhor printed For Men & Boys... ",
    productPrice: "RS.999",
    discount: "-30%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 676,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/7c1b1629afd499f51b408a0095cda8a4.jpg_200x200q80.jpg_.avif",
    productName: "1 Led candle Lamp with Rose Halo Reflection .. ",
    productPrice: "RS.499",
    discount: "-33%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 946,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/20ba3255ae55fe87bbab8b4837a3c60d.png_200x200q80.png_.avif",
    productName: "Eldorado Transparent Lightweight Anti Glare UV Eyeglasses...",
    productPrice: "RS.359",
    discount: "-21%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 376,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/6d7ed11cd11543c8592839ee0fb0818b.jpg_200x200q80.jpg_.avif",
    productName: "Beautiful Glass Bottle Water Bottle with Vacuum Flask .. ",
    productPrice: "RS.999",
    discount: "-70%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 2345,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/Sc01905cd4a934ef89beee57867487ecen.jpg_200x200q80.jpg_.avif",
    productName: "Dior Sauvage Perfume For Men | Sauvage Dior | 100ml ... ",
    productPrice: "RS.799",
    discount: "-29%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 876,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/711242fb33e688e9c90d1e7bc2fff4ec.png_200x200q80.png_.avif",
    productName: "Misri hijab/ Ninja Nector 2 Pcs ( 1scarf 1cap) Soft Shiffon Pinless ",
    productPrice: "RS.780",
    discount: "-47%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 1890,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/9df4998c0b962c7f21252b577fba5057.png_400x400q80.png_.avif",
    productName: "Meclay London Thick & Dense Shampoo 660ml + Conditioner 180ml Pair...",
    productPrice: "RS.1699",
    discount: "-19%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 349,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/g/kf/S87a4b5d09c094005a8a7210307a27a71Q.jpg_200x200q80.jpg_.avif",
    productName: "Stylish Hublot Man's Watch With Fragrant Belt Black Color Watch.. ",
    productPrice: "RS.999",
    discount: "-58%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 2178,
  },
   {
    productImage:
      "https://img.drz.lazcdn.com/static/pk/p/96c8e39603827a931bb31de6e09004dc.jpg_400x400q80.jpg_.avif",
    productName: "GLUPATONE Extreme Strong Whitening Emulsion Ultra Plus GS-120 .. ",
    productPrice: "RS.399",
    discount: "-37%",
    productRating: (
      <span>
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </span>
    ),
    Comments: 592,
  },

];
console.log(productsData);

function ProductCard(props) {
  return (
    <>
      <a className="product" href="#">
        {" "}
        <div>
          <div className="image">
            <img src={props.productImage} alt="Products" />
          </div>
          <div className="description">
            <p className="productName">{props.productName}</p>
            <div className="price">
              <span>{props.productPrice}</span>
              <span>{props.discount}</span>
            </div>
            <div className="rating">
              <span>{props.productRating}</span>
              <div className="comments">({props.Comments})</div>
            </div>
          </div>
        </div>
      </a>
    </>
  );
}

function daraz() {
  return (
    <> 
      <h1 >Daraz E-commerce Store </h1>
      <div className="products">
        {productsData.map((product) => (
          <ProductCard {...product} />
        ))}
      </div>
    </>
  );
}

export default daraz;