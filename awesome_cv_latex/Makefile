.PHONY: variants all clean

CC = xelatex
VARIANTS_DIR = src/variants
VARIANTS = bi-leader data-bi-engineer data-engineer

variants: $(foreach v, $(VARIANTS), $v.pdf)

%.pdf:
	cd $(VARIANTS_DIR)/$* && $(CC) -interaction=nonstopmode -halt-on-error cv.tex

clean:
	rm -f $(foreach v, $(VARIANTS), $(VARIANTS_DIR)/$v/cv.pdf)
