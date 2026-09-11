"""Compatibility entry point: build reviewed unit-specific content."""
from build_global_success import grade11_parts, write_unit, write_grade11_reviews
from global_success_11 import UNITS

if __name__ == "__main__":
    for number, unit in enumerate(UNITS, 1):
        write_unit(11, number, unit, grade11_parts(number, unit))
    write_grade11_reviews()
    print("Built 10 grade 11 units and 4 reviews from original content.")
