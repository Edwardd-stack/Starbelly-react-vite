import { Container, Stack } from "@mui/material";
import Box from "@mui/joy/Box";
import AspectRatio from "@mui/joy/AspectRatio";
import Avatar from "@mui/joy/Avatar";
import Card from "@mui/joy/Card";
import CardCover from "@mui/joy/CardCover";
import IconButton from "@mui/joy/IconButton";
import Typography from "@mui/joy/Typography";
import Link from "@mui/joy/Link";
import Favorite from "@mui/icons-material/Favorite";
import Visibility from "@mui/icons-material/Visibility";
import { CssVarsProvider } from "@mui/joy/styles";
import { MdAddShoppingCart } from "react-icons/md";
import { IoHeartOutline } from "react-icons/io5";

const list = [
  { productName: "Smoky Burger", imagePath: "/img/smoky-burger.webp" },
  { productName: "Veggie Bowl", imagePath: "/img/veggie-bowl.webp" },
  { productName: "Salmon Sushi", imagePath: "/img/salmon-sushi.webp" },
  { productName: "Creamy Pasta", imagePath: "/img/creamy-pasta.webp" },
];

export default function PopularDishes() {
  return (
    <div className="popular-dishes-frame">
      <Container>
        <Stack className="popular-section">
          <Box className="popular-title">Most popular dishes</Box>
          <Stack className="cards-frame">
            {list.map((ele, index) => {
              return (
                <CssVarsProvider key={index}>
                  <Card
                    className="cards"
                    variant="plain"
                    sx={{
                      width: 300,
                      bgcolor: "initial",
                      p: 0,
                      "&:hover img": {
                        transform: "scale(1.06)",
                      },
                    }}
                  >
                    <Box
                      className="cards-img"
                      sx={{ position: "relative", overflow: "hidden" }}
                    >
                      <AspectRatio ratio="4/4">
                        <figure>
                          <img
                            src={ele.imagePath}
                            alt="Popular dishes img"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              transition: "transform 0.4s ease",
                            }}
                          />
                        </figure>
                      </AspectRatio>
                      <CardCover
                        className="gradient-cover"
                        sx={{
                          "&:hover, &:focus-within": {
                            opacity: 1,
                          },
                          opacity: 0,
                          transition: "0.1s ease-in",
                          background:
                            "linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.00345888) 63.94%, rgba(0,0,0,0.014204) 65.89%, rgba(0,0,0,0.0326639) 67.83%, rgba(0,0,0,0.0589645) 69.78%, rgba(0,0,0,0.0927099) 71.72%, rgba(0,0,0,0.132754) 73.67%, rgba(0,0,0,0.177076) 75.61%, rgba(0,0,0,0.222924) 77.56%, rgba(0,0,0,0.267246) 79.5%, rgba(0,0,0,0.30729) 81.44%, rgba(0,0,0,0.341035) 83.39%, rgba(0,0,0,0.367336) 85.33%, rgba(0,0,0,0.385796) 87.28%, rgba(0,0,0,0.396541) 89.22%, rgba(0,0,0,0.4) 91.17%)",
                        }}
                      >
                        <div>
                          <Box
                            sx={{
                              p: 2,
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                              flexGrow: 1,
                              alignSelf: "flex-end",
                            }}
                          >
                            <Typography
                              level="h2"
                              noWrap
                              sx={{ fontSize: "lg" }}
                            >
                              <Link
                                href="#dribbble-shot"
                                overlay
                                underline="none"
                                sx={{
                                  color: "#fff",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden",
                                  display: "block",
                                }}
                              >
                                {ele.productName}
                              </Link>
                            </Typography>
                            <IconButton
                              size="sm"
                              variant="solid"
                              sx={{
                                ml: "auto",
                                bgcolor: "rgba(40, 142, 238, 0.4)",
                              }}
                              color="neutral"
                            >
                              <MdAddShoppingCart />
                            </IconButton>
                            <IconButton
                              size="sm"
                              variant="solid"
                              color="neutral"
                              sx={{ bgcolor: "rgba(40, 142, 238, 0.4)" }}
                            >
                              <IoHeartOutline />
                            </IconButton>
                          </Box>
                        </div>
                      </CardCover>
                    </Box>
                    <Box
                      className="card-desc"
                      sx={{ display: "flex", gap: 1, alignItems: "center" }}
                    >
                      <Avatar
                        src={ele.imagePath}
                        size="sm"
                        sx={{ "--Avatar-size": "2rem" }}
                      />
                      <Typography
                        sx={{
                          fontSize: "md",
                          fontWeight: "md",
                          color: "#231e41",
                        }}
                      >
                        {ele.productName}
                      </Typography>
                      <Link
                        href="#dribbble-shot"
                        level="body-xs"
                        underline="none"
                        startDecorator={<Favorite />}
                        sx={{
                          fontSize: "md",
                          fontWeight: "md",
                          ml: "auto",
                          color: "#231e41",
                          "&:hover": { color: "danger.plainColor" },
                        }}
                      >
                        117
                      </Link>
                      <Link
                        href="#dribbble-shot"
                        level="body-xs"
                        underline="none"
                        startDecorator={<Visibility />}
                        sx={{
                          fontSize: "md",
                          fontWeight: "md",
                          color: "#231e41",
                          "&:hover": { color: "primary.plainColor" },
                        }}
                      >
                        10.4k
                      </Link>
                    </Box>
                  </Card>
                </CssVarsProvider>
              );
            })}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
