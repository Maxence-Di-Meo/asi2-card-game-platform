package cpe.atelier1.SpecPromptService;

public class CardRequest {

    private String imageUrl;
    private Float valueToDispatch;
    private int nbOfColors;
    private float randPart;
    private boolean someFlag;

    // Getters and setters
    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Float getValueToDispatch() {
        return valueToDispatch;
    }

    public void setValueToDispatch(Float valueToDispatch) {
        this.valueToDispatch = valueToDispatch;
    }

    public int getNbOfColors() {
        return nbOfColors;
    }

    public void setNbOfColors(int nbOfColors) {
        this.nbOfColors = nbOfColors;
    }

    public float getRandPart() {
        return randPart;
    }

    public void setRandPart(float randPart) {
        this.randPart = randPart;
    }

    public boolean isSomeFlag() {
        return someFlag;
    }

    public void setSomeFlag(boolean someFlag) {
        this.someFlag = someFlag;
    }
}
