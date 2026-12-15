// lessons/22-contains-duplicate/Starter.java
import java.util.*;

public class Main {
    static boolean containsDuplicate(int[] numbers) {
        return false;
    }

    public static void main(String[] args) {
        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));
        System.out.println(containsDuplicate(new int[]{1, 2, 3}));
        System.out.println(containsDuplicate(new int[]{-1, -1}));
        System.out.println(containsDuplicate(new int[]{0}));
        System.out.println(containsDuplicate(new int[]{0, -2, 4, 0}));
    }
}
