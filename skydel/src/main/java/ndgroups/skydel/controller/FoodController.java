package ndgroups.skydel.controller;

import ndgroups.skydel.model.Food;
import ndgroups.skydel.request.CreateFoodRequest;
import ndgroups.skydel.respnse.MessageResponse;
import ndgroups.skydel.service.Interface.IFoodService;
import ndgroups.skydel.service.Interface.IRestaurantService;
import ndgroups.skydel.service.Interface.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("${api.prefix}/foods")
public class FoodController {
    @Autowired
    private IFoodService foodService;
    @Autowired
    private IUserService userService;
    @Autowired
    private IRestaurantService restaurantService;

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<Food>>getRestaurantFoods(@PathVariable Integer restaurantId,
                                                        @RequestParam(required = false) boolean vegetarian,
                                                        @RequestParam(required = false) boolean nonveg,
                                                        @RequestParam(required = false) boolean seasonal,
                                                        @RequestParam(required = false) String foodCategory){
        List<Food>foods = foodService.getRestaurantFoods(restaurantId, vegetarian, nonveg, seasonal,
                foodCategory);
        return new ResponseEntity<>(foods, HttpStatus.OK);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Food>> searchFood(@RequestParam String name){
        List<Food>foods = foodService.searchFood(name);
        return new ResponseEntity<>(foods, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Food> getFoodById(@PathVariable Integer id) throws Exception {
        Food food = foodService.findFoodById(id);
        return new ResponseEntity<>(food, HttpStatus.OK);
    }

    @PutMapping("/edit/{id}")
    public ResponseEntity<Food> updateFood(@PathVariable Integer id, @RequestBody CreateFoodRequest req)
            throws Exception {
        Food food = foodService.updateFood(id, req);
        return new ResponseEntity<>(food, HttpStatus.OK);
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<MessageResponse> removeFood(@PathVariable Integer id) throws Exception {
        foodService.deleteFood(id);
        MessageResponse response = new MessageResponse();
        response.setMessage("food successfully deleted");
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
