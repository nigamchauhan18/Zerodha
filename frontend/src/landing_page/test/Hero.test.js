import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HeroSection from "../../landing_page/home/Hero";

describe("HeroSection Component", () => {
  test("should render HeroSection component", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
  });

  test("should render hero image", () => {
    render(<HeroSection />);
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
  });

  test("should have correct hero image source", () => {
    render(<HeroSection />);
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });

  test("should have correct image alt attribute", () => {
    render(<HeroSection />);
    const heroImage = screen.getByRole("img");
    expect(heroImage).toHaveAttribute("alt", "Hero Image");
  });

  test("should display correct heading", () => {
    render(<HeroSection />);
    expect(
      screen.getByRole("heading", { name: "Invest In Everything" }),
    ).toBeInTheDocument();
  });

  test("should render heading as h1", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  test("should display hero description", () => {
    render(<HeroSection />);
    expect(
      screen.getByText(
        "Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.",
      ),
    ).toBeInTheDocument();
  });

  test("should display signup button", () => {
    render(<HeroSection />);
    expect(
      screen.getByRole("button", { name: "Sign up for free" }),
    ).toBeInTheDocument();
  });

  test("should have correct button text", () => {
    render(<HeroSection />);
    const signupButton = screen.getByRole("button");
    expect(signupButton).toHaveTextContent("Sign up for free");
  });

  test("should have correct image CSS class", () => {
    render(<HeroSection />);
    const heroImage = screen.getByRole("img");
    expect(heroImage).toHaveClass("mb-5");
  });
});
