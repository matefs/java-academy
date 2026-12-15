// lessons/24-valid-parentheses/Starter.java
import java.util.*;

public class Main {
    static boolean isValid(String text) {
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isValid("()"));
        System.out.println(isValid("([]{})"));
        System.out.println(isValid("([)]"));
        System.out.println(isValid("]"));
        System.out.println(isValid("(("));
    }
}
